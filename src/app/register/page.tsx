"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert("Registration functionality will be connected to backend later.");
  };

  return (
    <main className="min-h-screen bg-orange-50">

      {/* ================= HEADER ================= */}

      <div className="px-6 py-6">
        <div className="mx-auto max-w-7xl">

          <Link
            href="/"
            className="text-2xl font-bold text-orange-600"
          >
            🍽️ Peruchi Wadi
          </Link>

        </div>
      </div>


      {/* ================= REGISTER ================= */}

      <section className="flex justify-center px-6 py-8">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

          {/* LEFT SIDE */}

          <div className="hidden bg-orange-600 p-10 text-white md:flex md:flex-col md:justify-center">

            <div className="text-7xl">
              🍽️
            </div>

            <h1 className="mt-6 text-4xl font-bold">
              Join Peruchi Wadi
            </h1>

            <p className="mt-5 leading-7 text-orange-100">
              Create your account and make ordering,
              reservations and restaurant visits easier.
            </p>

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Quick food ordering</span>
              </div>

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Easy table reservations</span>
              </div>

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Track your orders</span>
              </div>

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Enjoy special offers</span>
              </div>

            </div>

          </div>


          {/* RIGHT SIDE */}

          <div className="p-8 md:p-10">

            <div className="mx-auto max-w-md">

              <div className="text-center">

                <div className="text-5xl">
                  👤
                </div>

                <h2 className="mt-4 text-3xl font-bold text-gray-900">
                  Create Account
                </h2>

                <p className="mt-2 text-gray-600">
                  Register to get started
                </p>

              </div>


              {/* FORM */}

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >

                {/* FIRST + LAST NAME */}

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      First Name
                    </label>

                    <input
                      type="text"
                      required
                      placeholder="First name"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                  </div>


                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Last Name
                    </label>

                    <input
                      type="text"
                      required
                      placeholder="Last name"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                  </div>

                </div>


                {/* EMAIL */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                  />

                </div>


                {/* PHONE */}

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


                {/* PASSWORD */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Password
                  </label>

                  <div className="relative">

                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={6}
                      placeholder="Create password"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-lg"
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>

                  </div>

                </div>


                {/* CONFIRM PASSWORD */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Confirm Password
                  </label>

                  <div className="relative">

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      minLength={6}
                      placeholder="Confirm password"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-lg"
                    >
                      {showConfirmPassword ? "🙈" : "👁️"}
                    </button>

                  </div>

                </div>


                {/* TERMS */}

                <div className="flex items-start gap-2">

                  <input
                    type="checkbox"
                    id="terms"
                    required
                    className="mt-1 h-4 w-4 accent-orange-600"
                  />

                  <label
                    htmlFor="terms"
                    className="text-sm leading-5 text-gray-600"
                  >
                    I agree to the Terms & Conditions and
                    Privacy Policy.
                  </label>

                </div>


                {/* REGISTER BUTTON */}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-orange-600 px-6 py-3.5 font-bold text-white transition hover:bg-orange-700 active:scale-[0.99]"
                >
                  Create Account
                </button>

              </form>


              {/* LOGIN */}

              <div className="mt-8 text-center">

                <p className="text-sm text-gray-600">
                  Already have an account?
                </p>

                <Link
                  href="/login"
                  className="mt-1 inline-block font-semibold text-orange-600 hover:text-orange-700"
                >
                  Login to Your Account →
                </Link>

              </div>


              {/* HOME */}

              <div className="mt-6 text-center">

                <Link
                  href="/"
                  className="text-sm font-medium text-gray-500 hover:text-orange-600"
                >
                  ← Back to Home
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}