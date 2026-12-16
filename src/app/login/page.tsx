"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert("Login functionality will be connected to backend later.");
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


      {/* ================= LOGIN ================= */}

      <section className="flex min-h-[calc(100vh-100px)] items-center justify-center px-6 py-10">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

          {/* LEFT SIDE */}

          <div className="hidden bg-orange-600 p-10 text-white md:flex md:flex-col md:justify-center">

            <div className="text-7xl">
              🍛
            </div>

            <h1 className="mt-6 text-4xl font-bold">
              Welcome Back!
            </h1>

            <p className="mt-5 leading-7 text-orange-100">
              Login to your Peruchi Wadi account and enjoy
              delicious Maharashtrian food with a faster
              ordering experience.
            </p>

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Order your favourite dishes</span>
              </div>

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Book a restaurant table</span>
              </div>

              <div className="flex items-center gap-3">
                <span>✓</span>
                <span>Manage your orders easily</span>
              </div>

            </div>

          </div>


          {/* RIGHT SIDE */}

          <div className="p-8 md:p-10">

            <div className="mx-auto max-w-md">

              <div className="text-center">

                <div className="text-5xl">
                  🔐
                </div>

                <h2 className="mt-4 text-3xl font-bold text-gray-900">
                  Login
                </h2>

                <p className="mt-2 text-gray-600">
                  Sign in to your account
                </p>

              </div>


              {/* FORM */}

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >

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


                {/* PASSWORD */}

                <div>

                  <div className="mb-2 flex items-center justify-between">

                    <label className="block text-sm font-semibold text-gray-700">
                      Password
                    </label>

                    <button
                      type="button"
                      className="text-sm font-medium text-orange-600 hover:text-orange-700"
                    >
                      Forgot Password?
                    </button>

                  </div>

                  <div className="relative">

                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Enter your password"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-lg"
                      aria-label="Show password"
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>

                  </div>

                </div>


                {/* REMEMBER */}

                <div className="flex items-center gap-2">

                  <input
                    type="checkbox"
                    id="remember"
                    className="h-4 w-4 accent-orange-600"
                  />

                  <label
                    htmlFor="remember"
                    className="text-sm text-gray-600"
                  >
                    Remember me
                  </label>

                </div>


                {/* LOGIN BUTTON */}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-orange-600 px-6 py-3.5 font-bold text-white transition hover:bg-orange-700 active:scale-[0.99]"
                >
                  Login
                </button>

              </form>


              {/* REGISTER */}

              <div className="mt-8 text-center">

                <p className="text-sm text-gray-600">
                  Don&apos;t have an account?
                </p>

                <Link
                  href="/register"
                  className="mt-1 inline-block font-semibold text-orange-600 hover:text-orange-700"
                >
                  Create New Account →
                </Link>

              </div>


              {/* BACK HOME */}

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