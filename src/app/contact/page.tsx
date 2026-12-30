"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <h1 className="font-display text-3xl sm:text-4xl">Get in touch</h1>
      <p className="text-sm text-ink-soft mt-2 max-w-md">
        Questions about an order, a product, or just want to say hello? We usually reply within a
        business day.
      </p>

      <div className="grid lg:grid-cols-2 gap-12 mt-10">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="Full name" className="input" />
            <input required type="email" placeholder="Email address" className="input" />
          </div>
          <input placeholder="Subject" className="input" />
          <textarea required placeholder="Your message" rows={5} className="input resize-none" />
          <button className="btn-primary px-7 py-3 rounded-full text-sm font-medium">Send message</button>
        </form>

        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="h-10 w-10 rounded-full bg-cream-deep flex items-center justify-center shrink-0">
              <Mail className="h-4.5 w-4.5 text-rose" />
            </div>
            <div>
              <p className="text-sm font-medium">Email</p>
              <p className="text-sm text-ink-soft">hello@bellelovestarts.com</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="h-10 w-10 rounded-full bg-cream-deep flex items-center justify-center shrink-0">
              <Phone className="h-4.5 w-4.5 text-rose" />
            </div>
            <div>
              <p className="text-sm font-medium">Phone</p>
              <p className="text-sm text-ink-soft">+94 11 234 5678</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="h-10 w-10 rounded-full bg-cream-deep flex items-center justify-center shrink-0">
              <MapPin className="h-4.5 w-4.5 text-rose" />
            </div>
            <div>
              <p className="text-sm font-medium">Based in</p>
              <p className="text-sm text-ink-soft">Colombo, Sri Lanka</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
