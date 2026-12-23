export type InvitationText =
  | string
  | {
      readonly si: string;
      readonly en: string;
    };

export type InvitationPhoto = {
  readonly src: string;
  readonly alt: string;
};

export type InvitationCore = {
  readonly [key: string]: unknown;

  readonly site: {
    readonly title: string;
    readonly description: string;
    readonly [key: string]: unknown;
  };

  readonly couple: {
    readonly bride: InvitationText;
    readonly groom: InvitationText;
    readonly [key: string]: unknown;
  };

  readonly event: {
    readonly start: string;
    readonly end: string;
    readonly [key: string]: unknown;
  };

  readonly rsvp: {
    readonly deadline: InvitationText;
    readonly maxGuests: number;
    readonly [key: string]: unknown;
  };

  readonly audio?: {
    readonly music: string | null;
    readonly [key: string]: unknown;
  };
};
