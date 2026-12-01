import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { contactTopics } from "../../data/portfolio";
import { useUIStore } from "../../store/useUIStore";
import { Button } from "../ui/Button";

type FormState = "idle" | "sending" | "success" | "error";

const COOLDOWN_MS = 30_000;
let lastSubmitAt = 0;

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Enter a valid email address"),
  subject: z.enum(contactTopics),
  company: z.string().trim().max(100, "Keep under 100 characters").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

const defaultValues: FormValues = {
  name: "",
  email: "",
  subject: contactTopics[0],
  company: "",
  message: "",
};

export function ContactForm() {
  const setContactSent = useUIStore((s) => s.setContactSent);
  const [state, setState] = useState<FormState>("idle");
  const [submitMsg, setSubmitMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<FormValues>({ defaultValues });

  const onSubmit = handleSubmit(async (values) => {
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormValues | undefined;
        if (key) setError(key, { type: issue.code, message: issue.message });
      }
      setState("error");
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt < COOLDOWN_MS) {
      setSubmitMsg("Please wait 30 seconds between messages.");
      setState("error");
      return;
    }

    setSubmitMsg("");
    setState("sending");

    try {
      const hon =
        (document.getElementById("company_hp") as HTMLInputElement | null)
          ?.value ?? "";
      const data = parsed.data;
      const endpoint =
        import.meta.env.VITE_FORM_ENDPOINT ||
        "https://api.web3forms.com/submit";
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) {
        setState("error");
        setSubmitMsg(
          "The contact form is not configured yet. Please try again later.",
        );
        return;
      }

      const payload = {
        access_key: accessKey,
        name: data.name,
        email: data.email,
        subject: data.subject,
        company: data.company || undefined,
        message: data.message,
        _honey: hon,
      };

      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        const response = z
          .object({ success: z.boolean() })
          .safeParse(await res.json());
        if (!res.ok || !response.success || !response.data.success) {
          throw new Error("delivery failed");
        }
      }

      lastSubmitAt = Date.now();
      setContactSent(true);
      reset(defaultValues);
      setState("success");
    } catch {
      setState("error");
      setSubmitMsg("Something went wrong. Please try again.");
    }
  });

  if (state === "success") {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pass/15 text-2xl">
          ✅
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-pass">
          Message sent!
        </h3>
        <p className="mt-2 text-sm text-muted">
          Thanks — I’ll get back to you shortly.
        </p>
        <Button
          className="mt-6"
          variant="outline"
          onClick={() => setState("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    `min-w-0 w-full rounded-lg border bg-panel/60 px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-accent ${
      hasError ? "border-warn" : "border-line"
    }`;

  const selectClass = (hasError: boolean) =>
    `min-w-0 w-full rounded-lg border bg-panel px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent [color-scheme:dark] ${
      hasError ? "border-warn" : "border-line"
    }`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      data-testid="contact-form"
      className="glass rounded-2xl p-6 sm:p-8"
    >
      {/* Honeypot — hidden from humans & screen readers */}
      <input
        id="company_hp"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-name"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Name *
          </label>
          <input
            id="cf-name"
            {...register("name")}
            placeholder="Your name"
            className={inputClass(!!errors.name)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
          />
          {errors.name && (
            <p
              id="cf-name-error"
              className="mt-1 text-xs text-warn"
              role="alert"
            >
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-email"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Email *
          </label>
          <input
            id="cf-email"
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className={inputClass(!!errors.email)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "cf-email-error" : undefined}
          />
          {errors.email && (
            <p
              id="cf-email-error"
              className="mt-1 text-xs text-warn"
              role="alert"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-subject"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Subject *
          </label>
          <select
            id="cf-subject"
            {...register("subject")}
            className={selectClass(false)}
          >
            {contactTopics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="cf-company"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Company <span className="text-muted">(optional)</span>
          </label>
          <input
            id="cf-company"
            {...register("company")}
            placeholder="Company name"
            className={inputClass(!!errors.company)}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "cf-company-error" : undefined}
          />
          {errors.company && (
            <p
              id="cf-company-error"
              className="mt-1 text-xs text-warn"
              role="alert"
            >
              {errors.company.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="cf-message"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Message *
          </label>
          <textarea
            id="cf-message"
            rows={5}
            {...register("message")}
            placeholder="What would you like to discuss?"
            className={inputClass(!!errors.message)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "cf-message-error" : undefined}
          />
          {errors.message && (
            <p
              id="cf-message-error"
              className="mt-1 text-xs text-warn"
              role="alert"
            >
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"}
        </Button>
        <p className="text-sm text-warn" role="alert" aria-live="polite">
          {submitMsg ||
            (state === "error" ? "Please check the highlighted fields." : "")}
        </p>
      </div>

      <p className="mt-4 text-xs text-muted">
        I’ll reply to your inbox directly — usually within a day.
      </p>
    </form>
  );
}
