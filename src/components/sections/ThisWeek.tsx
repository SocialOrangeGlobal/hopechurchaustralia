"use client";

import { Reveal, Stagger } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const EVENTS = [
  {
    title: "Sunday Gathering",
    time: "Sun · 10:00AM",
    tone: "from-ember to-ember-dim",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    title: "Morning Tea",
    time: "Thu · 10:30AM",
    tone: "from-gold to-ember",
    span: "",
  },
  {
    title: "English Conversation",
    time: "Tue · 4–5PM",
    tone: "from-deep to-ink",
    span: "",
  },
  {
    title: "Youth Night",
    time: "Fri · 6:30PM",
    tone: "from-ink to-deep",
    span: "",
  },
  {
    title: "Prayer Gathering",
    time: "Sun · 9:15AM",
    tone: "from-ember-dim to-deep",
    span: "",
  },
];

export function ThisWeek() {
  return (
    <section id="this-week" className="bg-paper-dim py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="This week"
          title="A few ways to gather"
          description="From Sunday worship to weekday conversation groups — here's what's on."
        />

        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:grid-rows-2">
          {EVENTS.map((event) => (
            <Reveal key={event.title} className={event.span}>
              <div
                className={`group relative flex h-full min-h-[180px] flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-transform duration-500 hover:-translate-y-1 ${event.tone}`}
              >
                <div className="absolute inset-0 bg-ink/10 transition-opacity duration-500 group-hover:opacity-0" />
                <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-paper/80">
                  {event.time}
                </p>
                <h3 className="font-display relative mt-2 text-2xl italic text-paper">
                  {event.title}
                </h3>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
