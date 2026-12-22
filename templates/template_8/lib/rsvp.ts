export type RsvpState =
  | { status: "idle" }
  | { status: "error"; errors: { name?: boolean; attending?: boolean; form?: boolean } }
  | { status: "success"; attending: "yes" | "no" };

export const initialRsvpState: RsvpState = { status: "idle" };
