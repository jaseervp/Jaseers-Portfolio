"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "@/data/config";

interface FormValues {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  from_name: "",
  from_email: "",
  subject: "",
  message: "",
};

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() ?? "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() ?? "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() ?? "";

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.from_name.trim()) {
    errors.from_name = "Please enter your full name.";
  } else if (values.from_name.trim().length < 2) {
    errors.from_name = "Name must be at least 2 characters.";
  }

  if (!values.from_email.trim()) {
    errors.from_email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(values.from_email.trim())) {
    errors.from_email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject.";
  } else if (values.subject.trim().length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter your message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status !== "idle") {
      setSubmitState({ status: "idle", message: "" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: "error",
        message: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    if (!isEmailJsConfigured) {
      setSubmitState({
        status: "error",
        message:
          "EmailJS is not configured in this environment. Please use the direct email link to reach me.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ status: "idle", message: "" });

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: values.from_name.trim(),
          from_email: values.from_email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          to_email: siteConfig.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      if (response.status >= 200 && response.status < 300) {
        setSubmitState({
          status: "success",
          message: "Thank you. Your message has been sent successfully.",
        });
        setValues(initialValues);
        setErrors({});
        formRef.current?.reset();
      } else {
        setSubmitState({
          status: "error",
          message: "Unable to send your message right now. Please try emailing directly.",
        });
      }
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Failed to send message via EmailJS. Please check your connection or email me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Contact Details Side */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-foreground mb-5 font-heading">
                Let&apos;s work <br />
                <span className="text-muted-foreground">together.</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md">
                Open to discussing full-stack software development opportunities, enterprise backend architecture, and collaborative engineering work.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-border">
              <a
                href={siteConfig.socials.email}
                className="flex items-center gap-4 group w-fit rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="w-11 h-11 rounded-lg border border-border bg-card flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                    Email
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-foreground group-hover:underline break-all">
                    {siteConfig.email}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg border border-border bg-card flex items-center justify-center text-foreground">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                    Location
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-foreground">
                    {siteConfig.location}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs sm:text-sm font-medium text-foreground hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <FaGithub size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs sm:text-sm font-medium text-foreground hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <FaLinkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="glass-card p-6 sm:p-8 md:p-10 rounded-xl space-y-5 relative overflow-hidden"
            >
              {!isEmailJsConfigured && (
                <div
                  role="status"
                  className="rounded-lg border border-border bg-muted/60 p-4 text-xs sm:text-sm text-muted-foreground space-y-2"
                >
                  <div className="flex items-start gap-2 text-foreground font-medium">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Direct Email Fallback Active</span>
                  </div>
                  <p>
                    Contact form delivery requires EmailJS environment credentials (
                    <code className="font-mono text-xs">NEXT_PUBLIC_EMAILJS_*</code>). Until configured, you can reach me directly via email.
                  </p>
                  <a
                    href={siteConfig.socials.email}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-3.5 py-2 text-xs font-medium hover:bg-primary/90 transition-colors"
                  >
                    <Mail size={14} aria-hidden="true" />
                    Email {siteConfig.email}
                  </a>
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="from_name" className="block text-sm font-medium text-foreground">
                  Full Name <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  id="from_name"
                  name="from_name"
                  required
                  value={values.from_name}
                  onChange={(e) => handleChange("from_name", e.target.value)}
                  aria-invalid={Boolean(errors.from_name)}
                  aria-describedby={errors.from_name ? "from_name_error" : undefined}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-foreground transition-colors"
                  placeholder="Your full name"
                />
                {errors.from_name && (
                  <p id="from_name_error" className="text-xs text-destructive">
                    {errors.from_name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="from_email" className="block text-sm font-medium text-foreground">
                  Email Address <span className="text-destructive">*</span>
                </label>
                <input
                  type="email"
                  id="from_email"
                  name="from_email"
                  required
                  value={values.from_email}
                  onChange={(e) => handleChange("from_email", e.target.value)}
                  aria-invalid={Boolean(errors.from_email)}
                  aria-describedby={errors.from_email ? "from_email_error" : undefined}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-foreground transition-colors"
                  placeholder="you@example.com"
                />
                {errors.from_email && (
                  <p id="from_email_error" className="text-xs text-destructive">
                    {errors.from_email}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="block text-sm font-medium text-foreground">
                  Subject <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject_error" : undefined}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-foreground transition-colors"
                  placeholder="Project inquiry or job opportunity"
                />
                {errors.subject && (
                  <p id="subject_error" className="text-xs text-destructive">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-sm font-medium text-foreground">
                  Message <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message_error" : undefined}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-foreground transition-colors resize-none"
                  placeholder="Share details about your project or role..."
                />
                {errors.message && (
                  <p id="message_error" className="text-xs text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.status !== "idle" && (
                <div
                  role={submitState.status === "error" ? "alert" : "status"}
                  className={`rounded-lg border p-3.5 text-xs sm:text-sm flex items-start gap-2.5 ${
                    submitState.status === "success"
                      ? "border-border bg-secondary text-foreground"
                      : "border-destructive/40 bg-destructive/10 text-destructive"
                  }`}
                >
                  {submitState.status === "success" ? (
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{submitState.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || !isEmailJsConfigured}
                className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm flex items-center justify-center gap-2 transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"
                      aria-hidden="true"
                    />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={15} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
