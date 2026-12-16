"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import FoodCard from "../../components/FoodCard";
import { foods } from "../../data/foods";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
  "All",
  "Misal",
  "Snacks",
  "Beverages",
  "Desserts",
];

  const filteredFoods = foods.filter((food) => {
    const categoryMatch =
      selectedCategory === "All" ||
      food.category.toLowerCase() === selectedCategory.toLowerCase();

    const searchMatch =
      food.name.toLowerCase().includes(search.toLowerCase()) ||
      food.description.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">

        {/* =====================================================
            MENU HERO
        ===================================================== */}
        <section className="bg-orange-50 px-6 py-20">
          <div className="mx-auto max-w-7xl text-center">

            <p className="font-semibold uppercase tracking-wider text-orange-600">
              Peruchi Wadi
            </p>

            <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
              Our Delicious Menu
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
              Explore our authentic Maharashtrian dishes, special misal,
              snacks, beverages and delicious desserts.
            </p>

          </div>
        </section>


        {/* =====================================================
            MENU SECTION
        ===================================================== */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-7xl">

            {/* ==================== SEARCH ==================== */}
            <div className="mx-auto max-w-2xl">

              <div className="relative">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">
                  🔍
                </span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search for your favourite food..."
                  className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-5 text-gray-800 outline-none transition focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
                />

              </div>

            </div>


            {/* ==================== CATEGORIES ==================== */}
            <div className="mt-10">

              <div className="flex flex-wrap justify-center gap-3">

                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 ${
                      selectedCategory === category
                        ? "bg-orange-600 text-white shadow-md"
                        : "bg-orange-50 text-orange-700 hover:bg-orange-100"
                    }`}
                  >
                    {category}
                  </button>
                ))}

              </div>

            </div>


            {/* ==================== MENU HEADER ==================== */}
            <div className="mt-12 flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="text-sm font-medium text-orange-600">
                  Fresh & Delicious
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {selectedCategory === "All"
                    ? "All Dishes"
                    : selectedCategory}
                </h2>

              </div>

              <p className="text-sm text-gray-500">
                {filteredFoods.length}{" "}
                {filteredFoods.length === 1 ? "dish" : "dishes"} available
              </p>

            </div>


            {/* =====================================================
                FOOD CARDS
            ===================================================== */}

            {filteredFoods.length > 0 ? (

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {filteredFoods.map((food) => (
                  <FoodCard
                    key={food.id}
                    food={food}
                  />
                ))}

              </div>

            ) : (

              /* ==================== NO RESULT ==================== */
              <div className="py-24 text-center">

                <div className="text-7xl">
                  🍽️
                </div>

                <h3 className="mt-6 text-2xl font-bold text-gray-900">
                  No dishes found
                </h3>

                <p className="mx-auto mt-3 max-w-md text-gray-600">
                  We couldn&apos;t find any dish matching your search.
                  Try another food name or select a different category.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("All");
                  }}
                  className="mt-6 rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
                >
                  Show All Dishes
                </button>

              </div>

            )}

          </div>
        </section>


        {/* =====================================================
            BOTTOM CTA
        ===================================================== */}
        <section className="bg-orange-600 px-6 py-16">
          <div className="mx-auto max-w-4xl text-center text-white">

            <p className="text-4xl">
              🌶️
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Hungry for Authentic Misal?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-orange-100">
              Visit Peruchi Wadi and enjoy the traditional taste of
              Maharashtrian food with your family and friends.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <a
                href="/reservation"
                className="rounded-lg bg-white px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-50"
              >
                Book a Table
              </a>

              <a
                href="/"
                className="rounded-lg border-2 border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-orange-600"
              >
                Back to Home
              </a>

            </div>

          </div>
        </section>

      </main>
    </>
  );
}