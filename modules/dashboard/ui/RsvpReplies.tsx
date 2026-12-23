import type { RsvpReplyData } from "@/models/rsvp-reply.model";

type Reply = Omit<RsvpReplyData, "invitationId" | "createdAt" | "updatedAt"> & {
  id: string;
  createdAt: Date;
};

export default function RsvpReplies({ replies }: { replies: Reply[] }) {
  const attending = replies.filter((reply) => reply.attending === "yes");
  const guests = attending.reduce(
    (total, reply) => total + reply.guestCount,
    0
  );

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      <section className="overflow-hidden rounded-[2rem] border border-[#e8dcc3] bg-[#fffdf8]/95 shadow-[0_28px_90px_rgba(91,74,47,0.16)]">
        <div className="bg-gradient-to-br from-[#f8f0df] via-[#f4e8d3] to-[#e9d9bd] px-6 py-10 sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#a68545]">
            RSVP replies
          </p>
          <h1 className="mt-3 font-script text-[52px] leading-none text-[#5b4a2f] sm:text-[68px]">
            Guest responses
          </h1>
        </div>

        <div className="grid gap-4 p-6 sm:grid-cols-3 sm:p-10">
          {[
            ["Total replies", replies.length],
            ["Attending", attending.length],
            ["Guests", guests],
          ].map(([label, value]) => (
            <div
              key={String(label)}
              className="rounded-2xl border border-[#e1d5be] bg-[#faf6ee]/70 p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a68545]">
                {label}
              </p>
              <p className="mt-2 text-3xl font-semibold text-[#5b4a2f]">
                {value}
              </p>
            </div>
          ))}
        </div>

        <div className="px-6 pb-10 sm:px-10">
          {replies.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-[#d7c5a5] px-6 py-10 text-center text-sm text-[#6f614c]">
              No RSVP replies yet.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#e1d5be]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#faf6ee] text-xs uppercase tracking-[0.12em] text-[#765d31]">
                  <tr>
                    <th className="px-5 py-4">Guest</th>
                    <th className="px-5 py-4">Response</th>
                    <th className="px-5 py-4">Guests</th>
                    <th className="px-5 py-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {replies.map((reply) => (
                    <tr key={reply.id} className="border-t border-[#e1d5be]">
                      <td className="px-5 py-4 font-semibold text-[#5b4a2f]">
                        {reply.name}
                      </td>
                      <td className="px-5 py-4">
                        {reply.attending === "yes"
                          ? "Attending"
                          : "Not attending"}
                      </td>
                      <td className="px-5 py-4">{reply.guestCount}</td>
                      <td className="px-5 py-4 text-[#6f614c]">
                        {new Intl.DateTimeFormat("en", {
                          dateStyle: "medium",
                        }).format(reply.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
