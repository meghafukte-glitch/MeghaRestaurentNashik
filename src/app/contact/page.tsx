"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-orange-50">

        {/* ================= HERO ================= */}

        <section className="px-6 py-16 text-center">

          <p className="font-semibold uppercase tracking-wider text-orange-600">
            Peruchi Wadi
          </p>

          <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Have a question, feedback or want to know more about our
            delicious Maharashtrian food? We would love to hear from you.
          </p>

        </section>


        {/* ================= CONTACT CONTENT ================= */}

        <section className="px-6 pb-20">

          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">

            {/* ================= CONTACT INFO ================= */}

            <div className="space-y-5">

              {/* Location */}

              <div className="rounded-2xl bg-white p-6 shadow-md">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-2xl">
                    📍
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Visit Us
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      Peruchi Wadi
                      <br />
                      Nashik, Maharashtra
                    </p>
                  </div>

                </div>

              </div>


              {/* Phone */}

              <div className="rounded-2xl bg-white p-6 shadow-md">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-2xl">
                    📞
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Call Us
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                      +91 XXXXX XXXXX
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Available during opening hours
                    </p>
                  </div>

                </div>

              </div>


              {/* Email */}

              <div className="rounded-2xl bg-white p-6 shadow-md">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-2xl">
                    ✉️
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Email Us
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                      info@peruchiwadi.com
                    </p>
                  </div>

                </div>

              </div>


              {/* Opening Hours */}

              <div className="rounded-2xl bg-white p-6 shadow-md">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-2xl">
                    🕐
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Opening Hours
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                      Monday - Sunday
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      8:00 AM - 10:00 PM
                    </p>
                  </div>

                </div>

              </div>

            </div>


            {/* ================= CONTACT FORM ================= */}

            <div className="rounded-2xl bg-white p-8 shadow-md lg:col-span-2 md:p-10">

              {submitted ? (

                <div className="flex min-h-[500px] flex-col items-center justify-center text-center">

                  <div className="text-7xl">
                    🎉
                  </div>

                  <h2 className="mt-6 text-3xl font-bold text-gray-900">
                    Message Sent Successfully!
                  </h2>

                  <p className="mt-4 max-w-md text-gray-600">
                    Thank you for contacting Peruchi Wadi.
                    We have received your message and will get back
                    to you soon.
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
                  >
                    Send Another Message
                  </button>

                </div>

              ) : (

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >

                  <div>
                    <p className="font-semibold uppercase tracking-wider text-orange-600">
                      Get In Touch
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-gray-900">
                      Send Us a Message
                    </h2>

                    <p className="mt-3 text-gray-600">
                      Fill out the form below and our team will get
                      back to you.
                    </p>
                  </div>


                  {/* Name + Phone */}

                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Full Name
                      </label>

                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>


                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>

                  </div>


                  {/* Email */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Email Address
                    </label>

                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                  </div>


                  {/* Subject */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Subject
                    </label>

                    <input
                      type="text"
                      required
                      placeholder="How can we help you?"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                  </div>


                  {/* Message */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Message
                    </label>

                    <textarea
                      required
                      rows={6}
                      placeholder="Write your message here..."
                      className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                  </div>


                  {/* Submit */}

                  <button
                    type="submit"
                    className="rounded-lg bg-orange-600 px-8 py-3.5 font-bold text-white transition hover:bg-orange-700 active:scale-[0.99]"
                  >
                    ✉️ Send Message
                  </button>

                </form>

              )}

            </div>

          </div>

        </section>


        {/* ================= MAP SECTION ================= */}

        <section className="bg-white px-6 py-16">

          <div className="mx-auto max-w-6xl">

            <div className="text-center">

              <p className="font-semibold uppercase tracking-wider text-orange-600">
                Find Us
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                Visit Peruchi Wadi
              </h2>

              <p className="mt-4 text-gray-600">
                Come and enjoy authentic Maharashtrian food with us.
              </p>

            </div>


            {/* Map Placeholder */}

            <div className="mt-10 flex h-[350px] items-center justify-center overflow-hidden rounded-2xl bg-orange-100 shadow-md">

              <div className="text-center">

                <div className="text-7xl">
                  📍
                </div>

                <h3 className="mt-4 text-2xl font-bold text-gray-900">
                  Peruchi Wadi
                </h3>

                <p className="mt-2 text-gray-600">
                  Nashik, Maharashtra
                </p>

                <button
                  className="mt-6 rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
                  onClick={() =>
                    window.open(
                      "https://www.google.com/maps/search/?api=1&query=Peruchi+Wadi+Nashik",
                      "_blank"
                    )
                  }
                >
                  📍 Open in Google Maps
                </button>

              </div>

            </div>

          </div>

        </section>


        {/* ================= CTA ================= */}

        <section className="bg-orange-600 px-6 py-16">

          <div className="mx-auto max-w-4xl text-center text-white">

            <div className="text-5xl">
              🍽️
            </div>

            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              Ready to Taste Authentic Misal?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-orange-100">
              Visit Peruchi Wadi and enjoy delicious traditional
              Maharashtrian food with your loved ones.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <a
                href="/menu"
                className="rounded-lg bg-white px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-50"
              >
                View Menu
              </a>

              <a
                href="/reservation"
                className="rounded-lg border-2 border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-orange-600"
              >
                Book a Table
              </a>

            </div>

          </div>

        </section>

      </main>
    </>
  );
}