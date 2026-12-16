"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "../../components/Navbar";

type PaymentMethod = "upi" | "credit" | "debit" | "cash";

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("upi");

  const [orderType, setOrderType] = useState("delivery");

  const [showSuccess, setShowSuccess] = useState(false);

  const subtotal = 450;
  const deliveryCharge = orderType === "delivery" ? 40 : 0;
  const tax = 23;
  const discount = 50;

  const total =
    subtotal + deliveryCharge + tax - discount;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-[80vh] items-center justify-center bg-orange-50 px-6 py-16">

          <div className="w-full max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-5xl">
              ✅
            </div>

            <h1 className="mt-6 text-3xl font-bold text-gray-900">
              Order Placed Successfully!
            </h1>

            <p className="mt-4 text-gray-600">
              Thank you for ordering from Peruchi Wadi.
              Your order has been received successfully.
            </p>

            <div className="mt-6 rounded-xl bg-orange-50 p-5">

              <p className="text-sm text-gray-500">
                Order ID
              </p>

              <p className="mt-1 text-xl font-bold text-orange-600">
                #PW1024
              </p>

              <p className="mt-3 text-sm text-gray-600">
                Total Amount
              </p>

              <p className="mt-1 text-2xl font-bold text-gray-900">
                ₹{total}
              </p>

            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <Link
                href="/menu"
                className="rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
              >
                Order More
              </Link>

              <Link
                href="/"
                className="rounded-lg border-2 border-orange-600 px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-50"
              >
                Back to Home
              </Link>

            </div>

          </div>

        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">

        {/* ================= HEADER ================= */}

        <section className="bg-orange-50 px-6 py-14">

          <div className="mx-auto max-w-7xl text-center">

            <p className="font-semibold uppercase tracking-wider text-orange-600">
              Peruchi Wadi
            </p>

            <h1 className="mt-3 text-4xl font-bold text-gray-900">
              Checkout
            </h1>

            <p className="mt-4 text-gray-600">
              Complete your order and enjoy delicious food.
            </p>

          </div>

        </section>


        {/* ================= CHECKOUT ================= */}

        <section className="px-6 py-12">

          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">

            {/* =================================================
                LEFT SIDE
            ================================================= */}

            <div className="space-y-8 lg:col-span-2">

              {/* CUSTOMER DETAILS */}

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <h2 className="text-2xl font-bold text-gray-900">
                  👤 Customer Details
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Enter your contact information
                </p>


                <div className="mt-6 grid gap-5 sm:grid-cols-2">

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      First Name
                    </label>

                    <input
                      type="text"
                      required
                      placeholder="First name"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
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
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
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
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                  </div>


                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Email Address
                    </label>

                    <input
                      type="email"
                      required
                      placeholder="example@gmail.com"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                  </div>

                </div>

              </div>


              {/* ORDER TYPE */}

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <h2 className="text-2xl font-bold text-gray-900">
                  🍽️ Order Type
                </h2>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">

                  {/* DELIVERY */}

                  <button
                    type="button"
                    onClick={() => setOrderType("delivery")}
                    className={`rounded-xl border-2 p-5 text-left transition ${
                      orderType === "delivery"
                        ? "border-orange-600 bg-orange-50"
                        : "border-gray-200 hover:border-orange-300"
                    }`}
                  >

                    <div className="text-3xl">
                      🛵
                    </div>

                    <h3 className="mt-3 font-bold">
                      Delivery
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Get food delivered
                    </p>

                  </button>


                  {/* TAKEAWAY */}

                  <button
                    type="button"
                    onClick={() => setOrderType("takeaway")}
                    className={`rounded-xl border-2 p-5 text-left transition ${
                      orderType === "takeaway"
                        ? "border-orange-600 bg-orange-50"
                        : "border-gray-200 hover:border-orange-300"
                    }`}
                  >

                    <div className="text-3xl">
                      🥡
                    </div>

                    <h3 className="mt-3 font-bold">
                      Takeaway
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Pick up from restaurant
                    </p>

                  </button>


                  {/* DINE IN */}

                  <button
                    type="button"
                    onClick={() => setOrderType("dinein")}
                    className={`rounded-xl border-2 p-5 text-left transition ${
                      orderType === "dinein"
                        ? "border-orange-600 bg-orange-50"
                        : "border-gray-200 hover:border-orange-300"
                    }`}
                  >

                    <div className="text-3xl">
                      🍽️
                    </div>

                    <h3 className="mt-3 font-bold">
                      Dine-in
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Eat at restaurant
                    </p>

                  </button>

                </div>


                {/* DELIVERY ADDRESS */}

                {orderType === "delivery" && (

                  <div className="mt-6">

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Delivery Address
                    </label>

                    <textarea
                      rows={4}
                      required
                      placeholder="Enter your complete delivery address"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                    />

                  </div>

                )}

              </div>


              {/* PAYMENT */}

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <h2 className="text-2xl font-bold text-gray-900">
                  💳 Payment Method
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Choose your preferred payment method
                </p>


                {/* PAYMENT OPTIONS */}

                <div className="mt-6 grid gap-3 sm:grid-cols-2">

                  {/* UPI */}

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("upi")}
                    className={`rounded-xl border-2 p-4 text-left ${
                      paymentMethod === "upi"
                        ? "border-orange-600 bg-orange-50"
                        : "border-gray-200"
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      <span className="text-2xl">
                        📱
                      </span>

                      <div>

                        <p className="font-bold">
                          UPI
                        </p>

                        <p className="text-xs text-gray-500">
                          Google Pay / PhonePe / Paytm
                        </p>

                      </div>

                    </div>

                  </button>


                  {/* CREDIT CARD */}

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("credit")}
                    className={`rounded-xl border-2 p-4 text-left ${
                      paymentMethod === "credit"
                        ? "border-orange-600 bg-orange-50"
                        : "border-gray-200"
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      <span className="text-2xl">
                        💳
                      </span>

                      <div>

                        <p className="font-bold">
                          Credit Card
                        </p>

                        <p className="text-xs text-gray-500">
                          Visa / Mastercard / RuPay
                        </p>

                      </div>

                    </div>

                  </button>


                  {/* DEBIT CARD */}

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("debit")}
                    className={`rounded-xl border-2 p-4 text-left ${
                      paymentMethod === "debit"
                        ? "border-orange-600 bg-orange-50"
                        : "border-gray-200"
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      <span className="text-2xl">
                        💳
                      </span>

                      <div>

                        <p className="font-bold">
                          Debit Card
                        </p>

                        <p className="text-xs text-gray-500">
                          Visa / Mastercard / RuPay
                        </p>

                      </div>

                    </div>

                  </button>


                  {/* CASH */}

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={`rounded-xl border-2 p-4 text-left ${
                      paymentMethod === "cash"
                        ? "border-orange-600 bg-orange-50"
                        : "border-gray-200"
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      <span className="text-2xl">
                        💵
                      </span>

                      <div>

                        <p className="font-bold">
                          Cash
                        </p>

                        <p className="text-xs text-gray-500">
                          Pay at restaurant / delivery
                        </p>

                      </div>

                    </div>

                  </button>

                </div>


                {/* UPI FORM */}

                {paymentMethod === "upi" && (

                  <div className="mt-6 rounded-xl bg-orange-50 p-5">

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      UPI ID
                    </label>

                    <input
                      type="text"
                      placeholder="example@upi"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-600"
                    />

                    <p className="mt-3 text-sm text-gray-500">
                      Example: name@oksbi, name@ybl
                    </p>

                  </div>

                )}


                {/* CARD FORM */}

                {(paymentMethod === "credit" ||
                  paymentMethod === "debit") && (

                  <div className="mt-6 rounded-xl bg-orange-50 p-5">

                    <div>

                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Card Number
                      </label>

                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-600"
                      />

                    </div>


                    <div className="mt-5">

                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Card Holder Name
                      </label>

                      <input
                        type="text"
                        placeholder="Name on card"
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-600"
                      />

                    </div>


                    <div className="mt-5 grid gap-5 sm:grid-cols-2">

                      <div>

                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Expiry Date
                        </label>

                        <input
                          type="text"
                          placeholder="MM / YY"
                          maxLength={7}
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-600"
                        />

                      </div>


                      <div>

                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          CVV
                        </label>

                        <input
                          type="password"
                          placeholder="•••"
                          maxLength={3}
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-600"
                        />

                      </div>

                    </div>

                  </div>

                )}


                {/* CASH */}

                {paymentMethod === "cash" && (

                  <div className="mt-6 rounded-xl bg-green-50 p-5">

                    <p className="font-semibold text-green-800">
                      💵 Cash Payment Selected
                    </p>

                    <p className="mt-2 text-sm text-green-700">
                      You can pay in cash when your order is
                      delivered or at the restaurant.
                    </p>

                  </div>

                )}

              </div>

            </div>


            {/* =================================================
                RIGHT SIDE - ORDER SUMMARY
            ================================================= */}

            <div>

              <div className="sticky top-24 rounded-2xl bg-white p-6 shadow-sm">

                <h2 className="text-2xl font-bold text-gray-900">
                  🛒 Order Summary
                </h2>


                {/* ITEMS */}

                <div className="mt-6 space-y-5">

                  <div className="flex justify-between gap-4">

                    <div>

                      <p className="font-semibold text-gray-900">
                        Chulivarachi Misal
                      </p>

                      <p className="text-sm text-gray-500">
                        Qty: 2
                      </p>

                    </div>

                    <p className="font-semibold">
                      ₹300
                    </p>

                  </div>


                  <div className="flex justify-between gap-4">

                    <div>

                      <p className="font-semibold text-gray-900">
                        Misal Pav
                      </p>

                      <p className="text-sm text-gray-500">
                        Qty: 1
                      </p>

                    </div>

                    <p className="font-semibold">
                      ₹150
                    </p>

                  </div>

                </div>


                {/* DIVIDER */}

                <div className="my-6 border-t" />


                {/* PRICE */}

                <div className="space-y-3 text-sm">

                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      Subtotal
                    </span>

                    <span>
                      ₹{subtotal}
                    </span>
                  </div>


                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      Delivery
                    </span>

                    <span>
                      ₹{deliveryCharge}
                    </span>
                  </div>


                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      Tax
                    </span>

                    <span>
                      ₹{tax}
                    </span>
                  </div>


                  <div className="flex justify-between text-green-600">
                    <span>
                      Discount
                    </span>

                    <span>
                      -₹{discount}
                    </span>
                  </div>

                </div>


                <div className="my-6 border-t" />


                {/* TOTAL */}

                <div className="flex items-center justify-between">

                  <span className="text-lg font-bold">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-orange-600">
                    ₹{total}
                  </span>

                </div>


                {/* PLACE ORDER */}

                <form onSubmit={handleSubmit}>

                  <button
                    type="submit"
                    className="mt-6 w-full rounded-xl bg-orange-600 px-6 py-4 font-bold text-white transition hover:bg-orange-700"
                  >
                    Place Order — ₹{total}
                  </button>

                </form>


                <Link
                  href="/cart"
                  className="mt-4 block text-center text-sm font-semibold text-orange-600 hover:text-orange-700"
                >
                  ← Back to Cart
                </Link>


                <div className="mt-5 rounded-lg bg-gray-50 p-4 text-center">

                  <p className="text-xs text-gray-500">
                    🔒 Secure checkout
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Your payment information is protected.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>

      </main>
    </>
  );
}