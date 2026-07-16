"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "@/components/ui/Button";

import {
  contactSchema,
  ContactFormData,
} from "@/lib/validation/contact";

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormData) {
    try {
      setIsSending(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error();
      }

      reset();

      alert("Message sent successfully!");
    } catch {
      alert("Something went wrong.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="max-w-2xl flex-1">
      <h2 className="mb-8 text-5xl text-primary">
        Message form
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-xl bg-surface p-8 shadow-card"
      >
        <div className="mb-6">
          <label htmlFor="name">
            Your Name
          </label>

          <input
            {...register("name")}
            id="name"
            className="mt-2 w-full rounded-md border border-border bg-background px-4 py-3"
          />

          <p className="mt-2 text-sm text-primary">
            {errors.name?.message}
          </p>
        </div>

        <div className="mb-6">
          <label htmlFor="email">
            Your E-mail
          </label>

          <input
            {...register("email")}
            id="email"
            type="email"
            className="mt-2 w-full rounded-md border border-border bg-background px-4 py-3"
          />

          <p className="mt-2 text-sm text-primary">
            {errors.email?.message}
          </p>
        </div>

        <div className="mb-8">
          <label htmlFor="message">
            Message
          </label>

          <textarea
            {...register("message")}
            id="message"
            rows={10}
            className="mt-2 w-full resize-none rounded-md border border-border bg-background px-4 py-3"
          />

          <p className="mt-2 text-sm text-primary">
            {errors.message?.message}
          </p>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isSending}
          >
            {isSending ? "Sending..." : "Send"}
          </Button>
        </div>
      </form>
    </section>
  );
}