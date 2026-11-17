"use client";

import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ContactFormClient() {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xwpnybby", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        toast.success("Thanks! Your message has been sent.", {
          position: "bottom-right",
        });
        form.reset();
      } else {
        toast.error("Something went wrong. Please try again.", {
          position: "bottom-right",
        });
      }
    } catch {
      toast.error("Network error. Please try again later.", {
        position: "bottom-right",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="min-w-0 p-6 space-y-6 w-full">
        {/* Hidden config fields */}
        <input
          type="hidden"
          name="_subject"
          value="New Enactus Windsor contact form submission"
        />
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
        />

        {/* Name */}
        <fieldset>
          <legend className="block text-sm font-medium text-white">
            Name <span className="text-xs text-gray-300">(required)</span>
          </legend>
          <div className="grid grid-cols-1 gap-4 mt-1 sm:grid-cols-2">
            <label htmlFor="contact-first-name" className="sr-only">First name</label>
            <input
              id="contact-first-name"
              type="text"
              name="first_name"
              autoComplete="given-name"
              placeholder="First Name"
              className="min-w-0 w-full bg-transparent border border-white/40 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand"
              required
            />
            <label htmlFor="contact-last-name" className="sr-only">Last name</label>
            <input
              id="contact-last-name"
              type="text"
              name="last_name"
              autoComplete="family-name"
              placeholder="Last Name"
              className="min-w-0 w-full bg-transparent border border-white/40 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand"
              required
            />
          </div>
        </fieldset>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-white">
            Email <span className="text-xs text-gray-300">(required)</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            className="w-full bg-transparent border border-white/40 text-white px-4 py-2 rounded-md mt-1 focus:outline-none focus:ring-2 focus:ring-brand"
            required
          />
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-white">
            Subject <span className="text-xs text-gray-300">(required)</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full bg-transparent border border-white/40 text-white px-4 py-2 rounded-md mt-1 focus:outline-none focus:ring-2 focus:ring-brand"
            required
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-white">
            Message <span className="text-xs text-gray-300">(required)</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Write your message here..."
            className="w-full bg-transparent border border-white/40 text-white px-4 py-2 rounded-md mt-1 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-brand"
            required
          />
        </div>

        {/* Submit */}
        <div className="flex justify-center">
          <button
            type="submit"
            disabled={submitting}
            className="button-primary mt-4"
          >
            {submitting ? "Sending..." : "Submit"}
          </button>
        </div>
      </form>

      <ToastContainer />
    </>
  );
}
