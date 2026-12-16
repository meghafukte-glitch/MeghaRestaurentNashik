"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";

export default function ReservationPage() {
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
            Book Your Table
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Reserve your table and enjoy authentic Maharashtrian food
            with your family and friends.
          </p>

        </section>


        {/* ================= RESERVATION ================= */}

        <section className="px-6 pb-20">

          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">

            {/* LEFT SIDE */}

            <div className="rounded-2xl bg-orange-600 p-8 text-white shadow-lg md:p-10">

              <p className="text-5xl">
                🍽️
              </p>

              <h2 className="mt-6 text-3xl font-bold">
                Enjoy Your Visit
              </h2>

              <p className="mt-4 leading-7 text-orange-100">
                Planning a family lunch, dinner or a special gathering?
                Book your table at Peruchi Wadi and enjoy delicious
                traditional Maharashtrian food.
              </p>


              {/* Information */}

              <div className="mt-8 space-y-5">

                <div className="flex gap-4">
                  <span className="text-2xl">📍</span>

                  <div>
                    <h3 className="font-bold">
                      Location
                    </h3>

                    <p className="mt-1 text-sm text-orange-100">
                      Peruchi Wadi, Nashik, Maharashtra
                    </p>
                  </div>
                </div>


                <div className="flex gap-4">
                  <span className="text-2xl">🕐</span>

                  <div>
                    <h3 className="font-bold">
                      Opening Hours
                    </h3>

                    <p className="mt-1 text-sm text-orange-100">
                      Monday - Sunday
                    </p>

                    <p className="text-sm text-orange-100">
                      8:00 AM - 10:00 PM
                    </p>
                  </div>
                </div>


                <div className="flex gap-4">
                  <span className="text-2xl">📞</span>

                  <div>
                    <h3 className="font-bold">
                      Contact
                    </h3>

                    <p className="mt-1 text-sm text-orange-100">
                      +91 08888082007
                    </p>
                  </div>
                </div>

              </div>

            </div>


            {/* RIGHT SIDE - FORM */}

            <div className="rounded-2xl bg-white p-8 shadow-lg md:p-10">

              {submitted ? (

                <div className="flex min-h-[450px] flex-col items-center justify-center text-center">

                  <div className="text-7xl">
                    🎉
                  </div>

                  <h2 className="mt-6 text-3xl font-bold text-gray-900">
                    Reservation Request Sent!
                  </h2>

                  <p className="mt-4 max-w-md text-gray-600">
                    Thank you for choosing Peruchi Wadi.
                    Our team will contact you shortly to confirm your
                    reservation.
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
                  >
                    Make Another Reservation
                  </button>

                </div>

              ) : (

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Reservation Details
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                      Fill in your details to reserve a table.
                    </p>
                  </div>


                  {/* Name */}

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


                  {/* Phone */}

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


                  {/* Email */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Email
                    </label>

                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />
                  </div>


                  {/* Date + Time */}

                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Date
                      </label>

                      <input
                        type="date"
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>


                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Time
                      </label>

                      <input
                        type="time"
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>

                  </div>


                  {/* Guests */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Number of Guests
                    </label>

                    <select
                      required
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    >

                      <option value="">
                        Select guests
                      </option>

                      <option value="1">
                        1 Person
                      </option>

                      <option value="2">
                        2 People
                      </option>

                      <option value="3">
                        3 People
                      </option>

                      <option value="4">
                        4 People
                      </option>

                      <option value="5">
                        5 People
                      </option>

                      <option value="6">
                        6 People
                      </option>

                      <option value="7">
                        7 People
                      </option>

                      <option value="8+">
                        8+ People
                      </option>

                    </select>
                  </div>


                  {/* Special Request */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Special Request
                    </label>

                    <textarea
                      rows={4}
                      placeholder="Any special request?"
                      className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />
                  </div>


                  {/* Submit */}

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-orange-600 px-6 py-3.5 font-bold text-white transition hover:bg-orange-700 active:scale-[0.99]"
                  >
                    🍽️ Reserve My Table
                  </button>

                </form>

              )}

            </div>

          </div>

        </section>

      </main>
    </>
  );
}