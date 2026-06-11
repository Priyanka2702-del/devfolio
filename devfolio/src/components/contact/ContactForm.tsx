"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    const result = schema.safeParse(data);
    if (!result.success) return;
    // Hook up to Formspree, Resend, or a Next.js Route Handler.
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    reset();
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <div className="font-serif text-2xl">Thanks — message sent.</div>
        <p className="mt-2 text-muted">I&apos;ll get back to you within a day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-medium">Name</label>
        <input id="name" {...register("name", { required: true, minLength: 2 })}
          className="mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 outline-none focus:border-accent" />
        {errors.name && <p className="mt-1 text-xs text-accent">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">Email</label>
        <input id="email" type="email" {...register("email", { required: true })}
          className="mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 outline-none focus:border-accent" />
        {errors.email && <p className="mt-1 text-xs text-accent">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">Message</label>
        <textarea id="message" rows={5} {...register("message", { required: true, minLength: 10 })}
          className="mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 outline-none focus:border-accent" />
        {errors.message && <p className="mt-1 text-xs text-accent">{errors.message.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting}
        className="inline-flex h-12 items-center rounded-full bg-fg px-8 text-bg hover:opacity-90 disabled:opacity-50">
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
