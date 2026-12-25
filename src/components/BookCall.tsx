"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Video } from "lucide-react";
import { SITE_HOST, booking, profile } from "@/data/site";
import { calendarInviteUrl, dayLabel, istInstant, slotLabel, upcomingWeekdays, type Day } from "@/lib/booking";
import { cn } from "@/lib/utils";

const weekdayFmt = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" });

/** A visually hidden native radio, so arrow keys and screen readers work for free. */
function Choice({
  name,
  checked,
  onChange,
  idle = "bg-card text-foreground hover:bg-border",
  className,
  children,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  idle?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block cursor-pointer">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={cn(
          "pressable flex items-center justify-center rounded-[12px] transition-colors duration-150",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground",
          checked ? "bg-foreground text-background" : idle,
          className,
        )}
      >
        {children}
      </span>
    </label>
  );
}

export default function BookCall() {
  const [minutes, setMinutes] = useState(booking.durations[0]);
  // Dates depend on "today", so they are filled in after mount to keep hydration stable.
  const [days, setDays] = useState<Day[] | null>(null);
  const [dayIndex, setDayIndex] = useState(0);
  const [time, setTime] = useState(booking.slots[0]);
  const [localTime, setLocalTime] = useState<string | null>(null);

  useEffect(() => setDays(upcomingWeekdays(new Date(), 10)), []);

  const day = days?.[dayIndex];

  // Show the visitor's own clock when they are not on India time.
  useEffect(() => {
    if (!day) return;
    const at = istInstant(day, time);
    const local = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", weekday: "short" }).format(at);
    const india = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", weekday: "short", timeZone: "Asia/Kolkata" }).format(at);
    setLocalTime(local === india ? null : local);
  }, [day, time]);

  const invite =
    day &&
    calendarInviteUrl({
      day,
      time,
      minutes,
      guest: profile.email,
      title: `Intro call with ${profile.name}`,
      details: `Booked from ${SITE_HOST}. Add a Google Meet link before saving and I'll see you there.`,
    });

  return (
    <div data-focus-item className="flex flex-col rounded-[24px] bg-elevated p-5 shadow-card sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-[13px] bg-[linear-gradient(180deg,#34c759,#1f9d45)] text-white">
            <Video size={21} strokeWidth={2} aria-hidden />
          </span>
          <div>
            <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-foreground">Intro call</h3>
            <p className="text-[14px] text-muted">
              <span className="tabular-nums">{minutes}</span> minutes on Google Meet
            </p>
          </div>
        </div>
        <fieldset className="flex gap-1 rounded-[14px] bg-card p-1">
          <legend className="sr-only">Duration</legend>
          {booking.durations.map((m) => (
            <Choice
              key={m}
              name="duration"
              checked={minutes === m}
              onChange={() => setMinutes(m)}
              idle="text-muted hover:text-foreground"
              className="h-8 px-3 text-[13px] font-medium tabular-nums"
            >
              {m} min
            </Choice>
          ))}
        </fieldset>
      </div>

      <fieldset className="mt-7">
        <legend className="mb-3 text-[13px] font-medium text-subtle">Pick a day</legend>
        <div className="grid grid-cols-5 gap-2">
          {days
            ? days.map((d, i) => (
                <Choice key={`${d.m}-${d.d}`} name="day" checked={i === dayIndex} onChange={() => setDayIndex(i)} className="h-16 flex-col gap-0.5">
                  <span className={cn("text-[12px]", i === dayIndex ? "text-background/70" : "text-muted")}>
                    {weekdayFmt.format(Date.UTC(d.y, d.m, d.d))}
                  </span>
                  <span className="text-[18px] font-semibold tabular-nums leading-none">{d.d}</span>
                </Choice>
              ))
            : Array.from({ length: 10 }, (_, i) => <span key={i} className="h-16 rounded-[12px] bg-card" aria-hidden />)}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-3 text-[13px] font-medium text-subtle">Time, India (IST)</legend>
        <div className="grid grid-cols-3 gap-2">
          {booking.slots.map((t) => (
            <Choice key={t} name="time" checked={time === t} onChange={() => setTime(t)} className="h-11 text-[14px] font-medium tabular-nums">
              {slotLabel(t)}
            </Choice>
          ))}
        </div>
        <p className="mt-2.5 min-h-5 text-[13px] text-muted" aria-live="polite">
          {localTime && <>That’s {localTime} where you are.</>}
        </p>
      </fieldset>

      <a
        href={invite || undefined}
        target="_blank"
        rel="noopener noreferrer"
        className="pressable mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-[14px] bg-foreground px-5 text-[15px] font-medium text-background hover:opacity-90"
      >
        {day ? (
          <>
            Book {dayLabel(day)} · {slotLabel(time)}
            <ArrowUpRight size={16} strokeWidth={2.25} aria-hidden />
          </>
        ) : (
          "Loading dates…"
        )}
      </a>
      <p className="mt-3 text-center text-[13px] text-subtle">Opens Google Calendar with the invite filled in.</p>
    </div>
  );
}
