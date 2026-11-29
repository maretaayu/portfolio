import { FormEvent, useState } from "react";
import { Layout } from "../../components/Layout";
import { field, label } from "../../components/VibeCoding/field";
import { PillLink } from "../../components/ui/PillLink";
import { plans, program } from "../../data/vibeCoding";
import { useCopy } from "../../hooks/useCopy";

export default function ReviewPage() {
  const tr = useCopy();
  const text = program.review;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    setStatus("sending");
    try {
      const { submitReview } = await import("../../lib/vibeCodingDb");
      await submitReview({
        name: value("name"),
        role: value("role"),
        plan: value("plan"),
        message: value("message"),
        privateFeedback: value("feedback"),
      });
      setStatus("done");
    } catch (failure) {
      console.error("Review failed", failure);
      setStatus("error");
    }
  };

  return (
    <Layout pageTitle={tr(text.seoTitle)} description={tr(text.description)} path="/vibe-coding/review" noindex>
      <div className="mx-auto w-full max-w-xl px-5 pb-20 pt-32">
        {status === "done" ? (
          <div role="status" className="panel rise-in text-center">
            <h1 className="heading-section">{tr(text.thanks)}</h1>
            <p className="text-body mt-3">{tr(text.thanksText)}</p>
            <PillLink href="/vibe-coding" className="mt-7">
              {tr(text.back)}
            </PillLink>
          </div>
        ) : (
          <>
            <h1 className="heading-section">{tr(text.title)}</h1>
            <p className="text-body mt-3">{tr(text.description)}</p>
            <form onSubmit={submit} className="panel mt-8 grid gap-5">
              <label className={label}>
                {tr(text.name)}
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className={label}>
                {tr(text.role)}
                <input name="role" className={field} />
              </label>
              <label className={label}>
                {tr(text.plan)}
                <select name="plan" required className={field}>
                  {/* these values match the ones already stored for earlier reviews */}
                  {plans.map((plan) => (
                    <option key={plan.id} value={plan.id === "pro" ? "Vibe Pro" : plan.name}>
                      {plan.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className={label}>
                {tr(text.message)}
                <textarea name="message" required rows={4} className={field} />
              </label>
              <label className={label}>
                {tr(text.feedback)}
                <textarea name="feedback" rows={3} className={field} />
              </label>
              {status === "error" && (
                <p role="alert" className="text-sm text-red-600">
                  {tr(text.error)}
                </p>
              )}
              <button type="submit" disabled={status === "sending"} className="rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-white hover:bg-brand-hover disabled:opacity-60">
                {tr(status === "sending" ? text.sending : text.submit)}
              </button>
            </form>
          </>
        )}
      </div>
    </Layout>
  );
}
