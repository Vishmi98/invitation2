
"use client";

import { ReactNode, useEffect, useState } from "react";
import type {
    InvitationCore,
    InvitationText,
} from "@/templates/types/invitation";

type Props = {
    content: InvitationCore;
    onChange: (content: InvitationCore) => void;
};

function getText(value: InvitationText | undefined) {
    if (typeof value === "string") {
        return { en: value, si: "" };
    }

    return {
        en: value?.en ?? "",
        si: value?.si ?? "",
    };
}

function getDateValue(value: string | undefined) {
    if (!value) return "";

    // Supports ISO date strings and datetime-local values.
    return value.length >= 16 ? value.slice(0, 16) : value;
}

const inputClass =
    "h-12 w-full rounded-xl border border-[#d7c5a5] bg-white mb-2 px-4 text-sm text-[#4a3f2e] outline-none transition placeholder:text-[#b3a68f] focus:border-[#b08d4c] focus:ring-4 focus:ring-[#b08d4c]/15";

const textareaClass =
    "min-h-28 w-full resize-y rounded-xl border border-[#d7c5a5] bg-white p-4 text-sm text-[#4a3f2e] outline-none placeholder:text-[#b3a68f] focus:border-[#b08d4c] focus:ring-4 focus:ring-[#b08d4c]/15";

const labelClass =
    "mb-2 block text-xs font-semibold uppercase tracking-[0.13em] text-[#7d6131]";

function Section({
    title,
    description,
    children,
}: {
    title: string;
    description: string;
    children: ReactNode;
}) {
    return (
        <section className="rounded-2xl border border-[#e8dcc3] bg-[#fffdf8] p-5 sm:p-7">
            <div className="mb-6">
                <h2 className="font-serif text-2xl text-[#5b4a2f]">
                    {title}
                </h2>
                <p className="mt-1 text-sm text-[#8a7b65]">
                    {description}
                </p>
            </div>

            <div className="space-y-5">{children}</div>
        </section>
    );
}

function PersonFields({
    title,
    values,
    onChange,
}: {
    title: string;
    values: { en: string; si: string };
    onChange: (language: "en" | "si", value: string) => void;
}) {
    return (
        <div className="rounded-xl bg-[#faf6ee] p-4 sm:p-5">
            <h3 className="mb-4 font-serif text-lg text-[#5b4a2f]">
                {title}
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
                <label>
                    <span className={labelClass}>English Name</span>
                    <input
                        className={inputClass}
                        value={values.en}
                        onChange={(e) => onChange("en", e.target.value)}
                        placeholder="e.g. Anushka Perera"
                    />
                </label>

                <label>
                    <span className={labelClass}>Sinhala Name</span>
                    <input
                        className={inputClass}
                        value={values.si}
                        onChange={(e) => onChange("si", e.target.value)}
                        placeholder="උදා: අනුෂ්කා පෙරේරා"
                    />
                </label>
            </div>
        </div>
    );
}

export default function InvitationForm({
    content,
    onChange,
}: Props) {
    const [form, setForm] = useState(() => ({
        site: {
            title: content.site.title ?? "",
            description: content.site.description ?? "",
        },
        bride: getText(content.couple.bride),
        groom: getText(content.couple.groom),
        event: {
            start: getDateValue(content.event.start),
            end: getDateValue(content.event.end),
        },
        rsvp: {
            deadline: getText(content.rsvp.deadline),
            maxGuests: content.rsvp.maxGuests ?? 2,
        },
        music: content.audio?.music ?? "",
    }));

    useEffect(() => {
        const updated: InvitationCore = {
            ...content,
            site: {
                ...content.site,
                title: form.site.title,
                description: form.site.description,
            },
            couple: {
                ...content.couple,
                bride: form.bride,
                groom: form.groom,
            },
            event: {
                ...content.event,
                start: form.event.start,
                end: form.event.end,
            },
            rsvp: {
                ...content.rsvp,
                deadline: form.rsvp.deadline,
                maxGuests: form.rsvp.maxGuests,
            },
            audio: content.audio
                ? {
                    ...content.audio,
                    music: form.music || null,
                }
                : form.music
                    ? { music: form.music }
                    : undefined,
        };

        onChange(updated);
    }, [form]);

    function updateField(
        section: "site" | "event" | "rsvp",
        field: string,
        value: string | number
    ) {
        setForm((previous) => ({
            ...previous,
            [section]: {
                ...previous[section],
                [field]: value,
            },
        }));
    }

    function updatePerson(
        person: "bride" | "groom",
        language: "en" | "si",
        value: string
    ) {
        setForm((previous) => ({
            ...previous,
            [person]: {
                ...previous[person],
                [language]: value,
            },
        }));
    }

    function updateDeadline(language: "en" | "si", value: string) {
        setForm((previous) => ({
            ...previous,
            rsvp: {
                ...previous.rsvp,
                deadline: {
                    ...previous.rsvp.deadline,
                    [language]: value,
                },
            },
        }));
    }

    return (
        <div className="space-y-6">

            {/* Website Details */}
            <Section
                title="Invitation Details"
                description="Add the main title and description of your invitation."
            >
                <label>
                    <span className={labelClass}>Invitation Title</span>
                    <input
                        className={inputClass}
                        value={form.site.title}
                        onChange={(e) =>
                            updateField("site", "title", e.target.value)
                        }
                        placeholder="e.g. Anushka & Dilshan Wedding"
                    />
                </label>

                <label>
                    <span className={labelClass}>Description</span>
                    <textarea
                        className={textareaClass}
                        value={form.site.description}
                        onChange={(e) =>
                            updateField("site", "description", e.target.value)
                        }
                        placeholder="e.g. Together with our families, we invite you to celebrate our special day..."
                    />
                </label>
            </Section>

            {/* Couple Details */}
            <Section
                title="Couple Details"
                description="Enter the bride and groom names in both languages."
            >
                <PersonFields
                    title="Bride Details"
                    values={form.bride}
                    onChange={(language, value) =>
                        updatePerson("bride", language, value)
                    }
                />
                <PersonFields
                    title="Groom Details"
                    values={form.groom}
                    onChange={(language, value) =>
                        updatePerson("groom", language, value)
                    }
                />
            </Section>

            {/* Event Details */}
            <Section
                title="Wedding Date & Time"
                description="Set the beginning and ending date and time of your event."
            >
                <div className="grid gap-5 sm:grid-cols-2">
                    <label>
                        <span className={labelClass}>Event Start</span>
                        <input
                            type="datetime-local"
                            className={inputClass}
                            value={form.event.start}
                            onChange={(e) =>
                                updateField("event", "start", e.target.value)
                            }
                        />
                    </label>

                    <label>
                        <span className={labelClass}>Event End</span>
                        <input
                            type="datetime-local"
                            className={inputClass}
                            value={form.event.end}
                            onChange={(e) =>
                                updateField("event", "end", e.target.value)
                            }
                        />
                    </label>
                </div>
            </Section>

            {/* RSVP Details */}
            <Section
                title="RSVP Settings"
                description="Configure guest confirmation details."
            >
                <div className="grid gap-5 sm:grid-cols-2">
                    <label>
                        <span className={labelClass}>
                            Maximum Number of Guests
                        </span>
                        <input
                            type="number"
                            min={1}
                            className={inputClass}
                            value={form.rsvp.maxGuests}
                            onChange={(e) =>
                                updateField(
                                    "rsvp",
                                    "maxGuests",
                                    Math.max(1, Number(e.target.value) || 1)
                                )
                            }
                            placeholder="e.g. 150"
                        />
                    </label>
                </div>

                <div>
                    <p className={labelClass}>RSVP Deadline (English)</p>
                    <input
                        className={inputClass}
                        value={form.rsvp.deadline.en}
                        onChange={(e) =>
                            updateDeadline("en", e.target.value)
                        }
                        placeholder="e.g. Please respond before 10th February 2027"
                    />
                </div>

                <div>
                    <p className={labelClass}>RSVP Deadline (Sinhala)</p>
                    <input
                        className={inputClass}
                        value={form.rsvp.deadline.si}
                        onChange={(e) =>
                            updateDeadline("si", e.target.value)
                        }
                        placeholder="උදා: කරුණාකර පෙබරවාරි 10ට පෙර පිළිතුරු ලබා දෙන්න"
                    />
                </div>
            </Section>
        </div>
    );
}
