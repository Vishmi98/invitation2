// Manage the security codes that unlock the templates (stored in MongoDB, see lib/access.ts).
//
//   npm run codes -- add <label> [--days N]   add a code; it asks for the code itself
//   npm run codes -- list                      show every code (labels only: codes are stored hashed)
//   npm run codes -- disable <label>           switch a code off and sign out everyone who used it
//   npm run codes -- enable <label>            switch a code back on
//   npm run codes -- remove <label>            delete a code and sign out everyone who used it
//   npm run codes -- signout                   sign out every unlocked browser
//
// Reads MONGODB_URI (and optional MONGODB_DB) from .env.local / .env, like the site does.
import { createHash } from "node:crypto";
import { createInterface } from "node:readline/promises";
import nextEnv from "@next/env";
import { MongoClient } from "mongodb";

nextEnv.loadEnvConfig(process.cwd());

const MIN_LENGTH = 6;

/** Must match hashSecret() in lib/access.ts. */
const hash = (value) => createHash("sha256").update(value).digest("hex");

function fail(message) {
  console.error(message);
  process.exit(1);
}

async function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question(question);
  rl.close();
  return answer.trim();
}

const [command, label, ...rest] = process.argv.slice(2);
if (!command) fail("Usage: npm run codes -- add <label> [--days N] | list | disable <label> | enable <label> | remove <label> | signout");
if (["add", "disable", "enable", "remove"].includes(command) && !label) fail(`Usage: npm run codes -- ${command} <label>`);

const uri = process.env.MONGODB_URI;
if (!uri) fail("MONGODB_URI is not set. Add it to .env.local first.");

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
try {
  await client.connect();
  const db = client.db(process.env.MONGODB_DB || "wedding_invitations");
  const codes = db.collection("access_codes");
  const sessions = db.collection("access_sessions");
  // Same index definitions as lib/access.ts.
  await codes.createIndex({ codeHash: 1 }, { unique: true });
  await codes.createIndex({ label: 1 }, { unique: true });

  const find = async () => (await codes.findOne({ label })) ?? fail(`No code labelled "${label}". Run: npm run codes -- list`);

  switch (command) {
    case "add": {
      const daysAt = rest.indexOf("--days");
      const days = daysAt === -1 ? null : Number(rest[daysAt + 1]);
      if (days !== null && !(days > 0)) fail("--days needs a number of days, e.g. --days 30");
      if (await codes.findOne({ label })) fail(`A code labelled "${label}" already exists.`);

      const code = await ask(`Security code for "${label}": `);
      if (code.length < MIN_LENGTH) fail(`Use at least ${MIN_LENGTH} characters.`);
      if (await codes.findOne({ codeHash: hash(code) })) fail("That code is already in use. Choose another.");

      const now = new Date();
      await codes.insertOne({
        label,
        codeHash: hash(code),
        active: true,
        createdAt: now,
        expiresAt: days ? new Date(now.getTime() + days * 86_400_000) : null,
        uses: 0,
      });
      console.log(`Added "${label}"${days ? `, valid for ${days} days` : ""}. Share the code only with people who should see the templates.`);
      break;
    }
    case "list": {
      const all = await codes.find({}, { projection: { codeHash: 0 } }).sort({ createdAt: 1 }).toArray();
      if (all.length === 0) console.log("No codes yet. Add one with: npm run codes -- add <label>");
      for (const item of all) {
        const live = await sessions.countDocuments({ codeId: item._id, expiresAt: { $gt: new Date() } });
        console.log(
          [
            item.label,
            item.active ? "on" : "OFF",
            item.expiresAt ? `expires ${item.expiresAt.toISOString().slice(0, 10)}` : "no expiry",
            `used ${item.uses ?? 0}x`,
            item.lastUsedAt ? `last ${item.lastUsedAt.toISOString().slice(0, 16).replace("T", " ")}` : "never used",
            `${live} unlocked browser(s)`,
          ].join("  |  "),
        );
      }
      break;
    }
    case "disable":
    case "enable": {
      const item = await find();
      await codes.updateOne({ _id: item._id }, { $set: { active: command === "enable" } });
      if (command === "disable") await sessions.deleteMany({ codeId: item._id });
      console.log(`"${label}" is now ${command === "enable" ? "on" : "off"}.`);
      break;
    }
    case "remove": {
      const item = await find();
      await sessions.deleteMany({ codeId: item._id });
      await codes.deleteOne({ _id: item._id });
      console.log(`Removed "${label}".`);
      break;
    }
    case "signout": {
      const { deletedCount } = await sessions.deleteMany({});
      console.log(`Signed out ${deletedCount} browser(s). Everyone needs a code again.`);
      break;
    }
    default:
      fail(`Unknown command "${command}".`);
  }
} catch (error) {
  fail(`MongoDB error: ${error instanceof Error ? error.message : error}`);
} finally {
  await client.close();
}
