"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
  } = useCart();

  const deliveryCharge = cartTotal > 500 || cartTotal === 0 ? 0 : 40;
  const grandTotal = cartTotal + deliveryCharge;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">

        {/* =====================================================
            CART HEADER
        ===================================================== */}
        <section className="bg-orange-50 px-6 py-16">
          <div className="mx-auto max-w-7xl text-center">

            <p className="font-semibold uppercase tracking-wider text-orange-600">
              Peruchi Wadi
            </p>

            <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
              Your Cart
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-gray-600">
              Review your selected dishes before placing your order.
            </p>

          </div>
        </section>


        {/* =====================================================
            EMPTY CART
        ===================================================== */}
        {cartItems.length === 0 ? (

          <section className="px-6 py-24">

            <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-md">

              <div className="text-7xl">
                🛒
              </div>

              <h2 className="mt-6 text-3xl font-bold text-gray-900">
                Your Cart is Empty
              </h2>

              <p className="mt-3 leading-7 text-gray-600">
                You haven&apos;t added any dishes yet.
                Explore our menu and choose your favourite food.
              </p>

              <Link
                href="/menu"
                className="mt-8 inline-block rounded-lg bg-orange-600 px-7 py-3 font-semibold text-white transition hover:bg-orange-700"
              >
                Explore Menu
              </Link>

            </div>

          </section>

        ) : (

          /* =====================================================
              CART CONTENT
          ===================================================== */
          <section className="px-6 py-16">

            <div className="mx-auto max-w-7xl">

              <div className="grid gap-8 lg:grid-cols-3">

                {/* =================================================
                    CART ITEMS
                ================================================= */}
                <div className="lg:col-span-2">

                  <div className="rounded-3xl bg-white p-6 shadow-md">

                    {/* Cart Top */}
                    <div className="flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">

                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          Selected Items
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                          {cartItems.length} different{" "}
                          {cartItems.length === 1 ? "item" : "items"}
                        </p>
                      </div>

                      <button
                        onClick={clearCart}
                        className="text-sm font-semibold text-red-500 transition hover:text-red-700"
                      >
                        Clear Cart
                      </button>

                    </div>


                    {/* Items */}
                    <div className="divide-y">

                      {cartItems.map((item) => (

                        <div
                          key={item.id}
                          className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                        >

                          {/* Image */}
                          <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-2xl sm:w-32">

                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="(max-width: 640px) 100vw, 128px"
                              className="object-cover"
                            />

                          </div>


                          {/* Details */}
                          <div className="flex-1">

                            <div className="flex items-start justify-between gap-4">

                              <div>
                                <h3 className="text-lg font-bold text-gray-900">
                                  {item.name}
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                  ⭐ {item.rating}
                                </p>
                              </div>

                              <p className="text-lg font-bold text-orange-600">
                                ₹{item.price * item.quantity}
                              </p>

                            </div>


                            {/* Quantity */}
                            <div className="mt-4 flex flex-wrap items-center gap-4">

                              <div className="flex items-center overflow-hidden rounded-lg border">

                                <button
                                  onClick={() =>
                                    decreaseQuantity(item.id)
                                  }
                                  className="px-4 py-2 text-lg font-bold text-gray-700 transition hover:bg-orange-50"
                                >
                                  −
                                </button>

                                <span className="min-w-10 border-x px-4 py-2 text-center font-semibold">
                                  {item.quantity}
                                </span>

                                <button
                                  onClick={() =>
                                    increaseQuantity(item.id)
                                  }
                                  className="px-4 py-2 text-lg font-bold text-gray-700 transition hover:bg-orange-50"
                                >
                                  +
                                </button>

                              </div>


                              <button
                                onClick={() =>
                                  removeFromCart(item.id)
                                }
                                className="text-sm font-semibold text-red-500 hover:text-red-700"
                              >
                                Remove
                              </button>

                            </div>

                          </div>

                        </div>

                      ))}

                    </div>


                    {/* Continue Shopping */}
                    <div className="border-t pt-6">

                      <Link
                        href="/menu"
                        className="font-semibold text-orange-600 hover:text-orange-700"
                      >
                        ← Continue Shopping
                      </Link>

                    </div>

                  </div>

                </div>


                {/* =================================================
                    ORDER SUMMARY
                ================================================= */}
                <div>

                  <div className="sticky top-6 rounded-3xl bg-white p-6 shadow-md">

                    <h2 className="text-2xl font-bold text-gray-900">
                      Order Summary
                    </h2>


                    <div className="mt-6 space-y-4">

                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>₹{cartTotal}</span>
                      </div>


                      <div className="flex justify-between text-gray-600">
                        <span>Delivery</span>

                        <span>
                          {deliveryCharge === 0
                            ? "FREE"
                            : `₹${deliveryCharge}`}
                        </span>
                      </div>


                      {cartTotal > 0 && cartTotal < 500 && (
                        <p className="rounded-lg bg-orange-50 p-3 text-sm text-orange-700">
                          Add ₹{500 - cartTotal} more to get free delivery!
                        </p>
                      )}


                      <div className="border-t pt-4">

                        <div className="flex justify-between">

                          <span className="text-lg font-bold text-gray-900">
                            Total
                          </span>

                          <span className="text-2xl font-bold text-orange-600">
                            ₹{grandTotal}
                          </span>

                        </div>

                      </div>

                    </div>


                    {/* Checkout */}
                    <Link
                      href="/checkout"
                      className="mt-8 block w-full rounded-xl bg-orange-600 px-6 py-4 text-center font-bold text-white transition hover:bg-orange-700"
                    >
                      Proceed to Checkout →
                    </Link>


                    <div className="mt-5 text-center">

                      <p className="text-xs text-gray-500">
                        🔒 Secure checkout
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </section>

        )}

      </main>
    </>
  );
}