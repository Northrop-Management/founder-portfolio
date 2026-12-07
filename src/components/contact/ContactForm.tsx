"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  contactData,
  contactSubmissionEndpoint,
} from "@/data/contactData";

const fieldVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const fieldListVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export default function ContactForm() {
  const reduceMotion = Boolean(useReducedMotion());
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!contactSubmissionEndpoint) {
      setFeedback({ type: "error", message: contactData.unavailableMessage });
      return;
    }

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());

    setIsSending(true);

    try {
      const response = await fetch(contactSubmissionEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        setFeedback({ type: "error", message: contactData.errorMessage });
        return;
      }

      form.reset();
      setFeedback({ type: "success", message: contactData.successMessage });
    } catch {
      setFeedback({ type: "error", message: contactData.errorMessage });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <motion.form
      id="contact-form"
      onSubmit={handleSubmit}
      aria-busy={isSending}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className="w-full max-w-[560px] scroll-mt-24 md:justify-self-end"
    >
      <motion.p
        variants={fieldVariants}
        className="text-xs font-medium uppercase tracking-[0.16em] text-[#7188D2]"
      >
        {contactData.formEyebrow}
      </motion.p>
      <motion.h2
        variants={fieldVariants}
        className="mt-4 text-[clamp(1.35rem,2.4vw,1.65rem)] font-semibold leading-tight tracking-[-0.035em] text-[#17181D]"
      >
        {contactData.formTitle}
      </motion.h2>
      <motion.p
        variants={fieldVariants}
        className="mt-3 text-sm leading-6 text-[#687180]"
      >
        {contactData.formDescription}
      </motion.p>

      <motion.div
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        variants={fieldListVariants}
        className="mt-5 space-y-3.5"
      >
        {contactData.fields.map((field) => (
          <motion.div key={field.id} variants={fieldVariants}>
            <label
              htmlFor={field.id}
              className="mb-1.5 block text-[13px] font-medium text-[#42454C]"
            >
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea
                id={field.id}
                name={field.name}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                minLength={field.minLength}
                maxLength={field.maxLength}
                required
                rows={3}
                className="min-h-[84px] w-full resize-y border-0 border-b border-[#C8CDD5] bg-transparent p-0 pb-2 text-sm leading-6 text-[#17181D] outline-none transition-colors duration-200 placeholder:text-[#9AA0AA] focus:border-[#7188D2] focus:ring-0"
              />
            ) : (
              <input
                id={field.id}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                minLength={"minLength" in field ? field.minLength : undefined}
                maxLength={field.maxLength}
                required
                className="h-10 w-full rounded-none border-0 border-b border-[#C8CDD5] bg-transparent px-0 text-sm text-[#17181D] outline-none transition-colors duration-200 placeholder:text-[#9AA0AA] focus:border-[#7188D2] focus:ring-0"
              />
            )}
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={fieldVariants}
        className="mt-5 border-t border-[#D9DDE3] pt-4"
      >
        <button
          type="submit"
          disabled={isSending}
          className="group flex h-[58px] w-[180px] items-center justify-between bg-[#111111] px-4 text-xs font-medium uppercase tracking-[0.025em] text-white transition-colors duration-200 hover:bg-[#272727] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7188D2] disabled:cursor-wait disabled:opacity-70"
        >
          <span>
            {isSending ? contactData.sendingLabel : contactData.submitLabel}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            size={18}
            className="text-[#7188D2] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
          />
        </button>
      </motion.div>

      {feedback && (
        <p
          role={feedback.type === "error" ? "alert" : "status"}
          aria-live={feedback.type === "error" ? "assertive" : "polite"}
          className={`mt-4 text-sm leading-6 ${
            feedback.type === "error" ? "text-[#B42318]" : "text-[#246B45]"
          }`}
        >
          {feedback.message}
        </p>
      )}
    </motion.form>
  );
}
