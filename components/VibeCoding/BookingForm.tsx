import { FormEvent, useEffect, useState } from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { plans, program } from "../../data/vibeCoding";
import { EMAIL } from "../../data/links";
import { useApp } from "../../context/AppContext";
import { useCopy } from "../../hooks/useCopy";
import type { PlanId, Slot } from "../../lib/vibeCodingDb";
import { SCHEDULE, upcomingSlots } from "../../lib/vibeCodingSchedule";
import { SectionLabel } from "../ui/SectionLabel";
import { field, label } from "./field";

type Status = "idle" | "sending" | "redirecting" | "done";

export function BookingForm({ plan, onPlanChange }: { plan: PlanId | ""; onPlanChange: (plan: PlanId | "") => void }) {
  const tr = useCopy();
  const { language } = useApp();
  const text = program.booking;
  const selectedPlan = plans.find((item) => item.id === plan);

  /** Slot documents from Firestore; null until they have loaded */
  const [records, setRecords] = useState<Slot[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);
  const [month, setMonth] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  // Live availability: slots taken by someone else update while the page is open.
  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    import("../../lib/vibeCodingDb")
      .then(({ subscribeSlots }) => {
        if (!cancelled) stop = subscribeSlots(setRecords, () => setLoadFailed(true));
      })
      .catch(() => setLoadFailed(true));
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  useEffect(() => {
    setChosen([]);
    setMonth(null);
    setError(null);
  }, [plan]);

  const locale = language === "id" ? "id-ID" : "en-GB";
  const { timeZone } = SCHEDULE;
  const monthOf = (slot: { start: Date }) => slot.start.toLocaleDateString(locale, { month: "short", year: "numeric", timeZone });
  const clock = (date: Date) => date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone });

  // Nothing is offered until the taken dates are known, to avoid double bookings.
  const matching =
    selectedPlan && records
      ? upcomingSlots().map((slot) => ({
          ...slot,
          booked: records.some(
            (record) => record.booked && (record.id === slot.id || record.start.getTime() === slot.start.getTime())
          ),
        }))
      : [];
  const months = Array.from(new Set(matching.map(monthOf)));
  const activeMonth = month && months.includes(month) ? month : months[0];

  // A slot someone else just took no longer counts as chosen.
  const valid = chosen.filter((id) => matching.some((slot) => slot.id === id && !slot.booked));
  const needed = selectedPlan?.slots ?? 1;
  const ready = Boolean(selectedPlan) && !selectedPlan?.soldOut && valid.length === needed;

  const toggle = (id: string) => {
    setError(null);
    if (valid.includes(id)) setChosen(valid.filter((value) => value !== id));
    else if (needed === 1) setChosen([id]);
    else if (valid.length < needed) setChosen([...valid, id]);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedPlan || !ready) return;

    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const booking = {
      name: value("name"),
      email: value("email"),
      wa: value("wa"),
      goal: value("goal"),
      tier: selectedPlan.id,
      slotIds: valid,
    };

    setStatus("sending");
    setError(null);
    try {
      const { createBooking } = await import("../../lib/vibeCodingDb");
      await createBooking(booking);

      if (selectedPlan.paymentUrl) {
        setStatus("redirecting");
        // Prefills the payment page so the details are not typed twice
        const url = new URL(selectedPlan.paymentUrl);
        url.search = new URLSearchParams({ name: booking.name, email: booking.email, mobile: booking.wa }).toString();
        window.location.assign(url.toString());
      } else {
        setStatus("done");
      }
    } catch (failure) {
      console.error("Booking failed", failure);
      const reason = (failure as { reason?: string }).reason;
      setError(tr(reason === "free-limit" ? text.errorFree : reason === "taken" ? text.errorTaken : text.errorOther));
      setStatus("idle");
    }
  };

  const buttonLabel =
    status === "sending"
      ? tr(text.sending)
      : ready
        ? tr(selectedPlan?.paymentUrl ? text.confirmPaid : text.confirmFree)
        : needed > 1 && valid.length > 0
          ? tr(text.pickMore).replace("{count}", String(needed - valid.length))
          : tr(text.pickSlot);

  const notice = !selectedPlan
    ? text.pickPlanFirst
    : loadFailed
      ? text.loadError
      : records === null
        ? text.loading
        : matching.length === 0
          ? text.empty
          : null;

  return (
    <section id="booking" aria-labelledby="booking-heading" className="gap-bottom scroll-mt-20">
      <div className="container-page">
        <div className="panel grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>{tr(text.label)}</SectionLabel>
            <h2 id="booking-heading" className="heading-section mt-3">
              {tr(text.title)}
            </h2>
            <p className="text-body mt-3">{tr(text.description)}</p>
            <p className="text-body mt-6 text-sm">
              {tr(text.questions)}{" "}
              <a href={`mailto:${EMAIL}`} className="font-semibold text-brand hover:underline dark:text-brand-light">
                {EMAIL}
              </a>
            </p>
          </div>

          <div className="lg:col-span-8 lg:pl-8">
            {status === "done" || status === "redirecting" ? (
              <div role="status" className="rise-in flex flex-col items-center rounded-3xl bg-canvas px-6 py-16 text-center dark:bg-white/5">
                <CheckCircleIcon className="h-14 w-14 text-brand" aria-hidden />
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">{tr(text.successTitle)}</h3>
                <p className="text-body mt-2 max-w-md">{tr(status === "done" ? text.successText : text.redirecting)}</p>
              </div>
            ) : (
              <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
                <label className={label}>
                  {tr(text.name)}
                  <input name="name" required autoComplete="name" className={field} />
                </label>
                <label className={label}>
                  {tr(text.email)}
                  <input name="email" type="email" required autoComplete="email" className={field} />
                </label>
                <label className={label}>
                  {tr(text.wa)}
                  <input name="wa" type="tel" required autoComplete="tel" placeholder="+62 8xx xxxx xxxx" className={field} />
                </label>
                <label className={label}>
                  {tr(text.plan)}
                  <select name="plan" required value={plan} onChange={(event) => onPlanChange(event.target.value as PlanId | "")} className={field}>
                    <option value="">{tr(text.planPlaceholder)}</option>
                    {plans.map((item) => (
                      <option key={item.id} value={item.id} disabled={item.soldOut}>
                        {item.option}
                        {item.soldOut ? ` · ${tr(program.pricing.soldOut)}` : ""}
                      </option>
                    ))}
                  </select>
                </label>

                <fieldset className="md:col-span-2">
                  <legend className={label}>{tr(text.slot)}</legend>
                  {notice ? (
                    <p role="status" className="mt-1.5 rounded-2xl bg-canvas px-4 py-6 text-center text-sm text-zinc-600 dark:bg-white/5 dark:text-zinc-400">
                      {tr(notice)}
                    </p>
                  ) : (
                    <>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {months.map((item) => (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={item === activeMonth}
                            onClick={() => setMonth(item)}
                            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                              item === activeMonth ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-canvas text-zinc-700 dark:bg-white/10 dark:text-zinc-300"
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
                        {matching
                          .filter((slot) => monthOf(slot) === activeMonth)
                          .map((slot) => {
                            const picked = valid.includes(slot.id);
                            return (
                              <button
                                key={slot.id}
                                type="button"
                                disabled={slot.booked}
                                aria-pressed={picked}
                                onClick={() => toggle(slot.id)}
                                className={`rounded-2xl p-3 text-left transition-[background-color,transform] motion-safe:active:scale-[0.97] ${
                                  slot.booked
                                    ? "cursor-not-allowed bg-canvas text-zinc-400 dark:bg-white/[0.03] dark:text-zinc-600"
                                    : picked
                                      ? "bg-brand text-white"
                                      : "bg-canvas text-zinc-900 hover:bg-brand-soft dark:bg-white/10 dark:text-white dark:hover:bg-brand/30"
                                }`}
                              >
                                <span className="block text-sm font-semibold">{slot.start.toLocaleDateString(locale, { weekday: "short", day: "numeric", timeZone })}</span>
                                <span className="block text-[13px]">
                                  {clock(slot.start)} - {clock(new Date(slot.start.getTime() + (selectedPlan?.minutes ?? 0) * 60000))} WIB
                                </span>
                                <span className="mt-1 block text-xs opacity-70">{tr(slot.booked ? text.booked : text.available)}</span>
                              </button>
                            );
                          })}
                      </div>
                      <p className="mt-2 text-xs text-zinc-500">{tr(text.schedule)}</p>
                    </>
                  )}
                </fieldset>

                <label className={`${label} md:col-span-2`}>
                  {tr(text.goal)}
                  <textarea name="goal" rows={3} placeholder={tr(text.goalPlaceholder)} className={field} />
                </label>

                <div className="md:col-span-2">
                  {error && (
                    <p role="alert" className="mb-3 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/15 dark:text-red-200">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={!ready || status === "sending"}
                    className="w-full rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-500 motion-safe:active:scale-[0.99] dark:disabled:bg-white/10"
                  >
                    {buttonLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
