import Image from "next/image";
import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";
import { foods } from "../data/foods";
import OfferCard from "../components/OfferCard";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        {/* =====================================================
            HERO SECTION
        ===================================================== */}
        <section className="bg-orange-50">
          <div className="mx-auto grid min-h-[600px] max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2">

            {/* Left Content */}
            <div>
              <p className="mb-4 font-semibold uppercase tracking-wider text-orange-600">
                Welcome to Peruchi Wadi
              </p>

              <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
                Authentic
                <span className="block text-orange-600">
                  Chulivarachi Misal
                </span>
                in Nashik
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                Experience the traditional taste of Maharashtra with our
                delicious and authentic misal, prepared with love and
                traditional flavors.
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">

                <a
                  href="/menu"
                  className="rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
                >
                  View Menu
                </a>

                <a
                  href="/reservation"
                  className="rounded-lg border-2 border-orange-600 px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-600 hover:text-white"
                >
                  Book a Table
                </a>

              </div>

              {/* Highlights */}
              <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-700">

                <div>
                  <span className="text-xl">🔥</span>
                  <span className="ml-2">
                    Traditional Taste
                  </span>
                </div>

                <div>
                  <span className="text-xl">⭐</span>
                  <span className="ml-2">
                    Loved by Customers
                  </span>
                </div>

                <div>
                  <span className="text-xl">🌶️</span>
                  <span className="ml-2">
                    Authentic Misal
                  </span>
                </div>

              </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <div className="relative h-[400px] w-full max-w-[500px] overflow-hidden rounded-3xl shadow-xl">

                <Image
                  src="/images/foods/misal.png"
                  alt="Chulivarachi Misal"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />

              </div>
            </div>

          </div>
        </section>


        {/* =====================================================
            FOOD CATEGORIES
        ===================================================== */}
        <section className="bg-white px-6 py-16">
          <div className="mx-auto max-w-7xl">

            {/* Heading */}
            <div className="text-center">

              <p className="font-semibold uppercase tracking-wider text-orange-600">
                Explore Our Menu
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                What Would You Like Today?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Discover our delicious selection of traditional Maharashtrian
                food and special dishes.
              </p>

            </div>


            {/* Categories */}
            <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">

              {/* Misal */}
              <div className="group cursor-pointer rounded-2xl border bg-orange-50 p-6 text-center transition hover:-translate-y-2 hover:shadow-lg">

                <div className="text-5xl">
                  🌶️
                </div>

                <h3 className="mt-4 font-bold text-gray-900">
                  Misal Specials
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Authentic Misal
                </p>

              </div>


              {/* Add-ons */}
              <div className="group cursor-pointer rounded-2xl border bg-orange-50 p-6 text-center transition hover:-translate-y-2 hover:shadow-lg">

                <div className="text-5xl">
                  🥣
                </div>

                <h3 className="mt-4 font-bold text-gray-900">
                  Add-ons
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Extra sides
                </p>

              </div>


              {/* Snacks */}
              <div className="group cursor-pointer rounded-2xl border bg-orange-50 p-6 text-center transition hover:-translate-y-2 hover:shadow-lg">

                <div className="text-5xl">
                  🥘
                </div>

                <h3 className="mt-4 font-bold text-gray-900">
                  Snacks
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Tasty snacks
                </p>

              </div>


              {/* Sweets */}
              <div className="group cursor-pointer rounded-2xl border bg-orange-50 p-6 text-center transition hover:-translate-y-2 hover:shadow-lg">

                <div className="text-5xl">
                  🍯
                </div>

                <h3 className="mt-4 font-bold text-gray-900">
                  Sweets
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Traditional sweets
                </p>

              </div>


              {/* Peru Special */}
              <div className="group cursor-pointer rounded-2xl border bg-orange-50 p-6 text-center transition hover:-translate-y-2 hover:shadow-lg">

                <div className="text-5xl">
                  🍐
                </div>

                <h3 className="mt-4 font-bold text-gray-900">
                  Peru Special
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Peru favourites
                </p>

              </div>


              {/* Kids */}
              <div className="group cursor-pointer rounded-2xl border bg-orange-50 p-6 text-center transition hover:-translate-y-2 hover:shadow-lg">

                <div className="text-5xl">
                  👧
                </div>

                <h3 className="mt-4 font-bold text-gray-900">
                  Kids
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Kids favourites
                </p>

              </div>

            </div>

          </div>
        </section>


        {/* =====================================================
            POPULAR DISHES
        ===================================================== */}
        <section className="bg-orange-50 px-6 py-16">
          <div className="mx-auto max-w-7xl">

            {/* Heading */}
            <div className="text-center">

              <p className="font-semibold uppercase tracking-wider text-orange-600">
                Our Specialities
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                Popular Dishes
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Taste some of our most loved traditional dishes.
              </p>

            </div>


            {/* Food Cards */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {foods.slice(0, 6).map((food) => (
                <FoodCard
                  key={food.id}
                  food={food}
                />
              ))}

            </div>


            {/* View Menu Button */}
            <div className="mt-10 text-center">

              <a
                href="/menu"
                className="inline-block rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
              >
                View Full Menu
              </a>

            </div>

          </div>
        </section>


        {/* =====================================================
            SPECIAL OFFERS
        ===================================================== */}
        <section className="bg-white px-6 py-16">
          <div className="mx-auto max-w-7xl">

            {/* Heading */}
            <div className="text-center">

              <p className="font-semibold uppercase tracking-wider text-orange-600">
                Today&apos;s Deals
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                Special Offers
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Enjoy delicious food with our special offers and combo deals.
              </p>

            </div>


            {/* Offer Cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">

              <OfferCard
                emoji="🌶️"
                discount="20% OFF"
                title="Misal Special"
                description="Enjoy our authentic Chulivarachi Misal with a special discount."
              />

              <OfferCard
                emoji="🍽️"
                discount="COMBO DEAL"
                title="Misal Combo"
                description="Misal, Pav and a refreshing beverage together at a special price."
              />

              <OfferCard
                emoji="🥤"
                discount="SPECIAL PRICE"
                title="Food & Beverage"
                description="Enjoy your favourite snacks with refreshing beverages."
              />

            </div>

          </div>
        </section>


        {/* =====================================================
            ABOUT RESTAURANT
        ===================================================== */}
        <section className="bg-orange-50 px-6 py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

            {/* Restaurant Image */}
            <div className="relative">

              <div className="overflow-hidden rounded-3xl shadow-xl">

                <Image
                  src="/images/restaurant/Peru-Chi-Wadi.png"
                  alt="Peruchi Wadi Restaurant"
                  width={700}
                  height={500}
                  className="h-[450px] w-full object-cover"
                />

              </div>


              {/* Badge */}
              <div className="absolute -bottom-6 -right-4 rounded-2xl bg-orange-600 px-6 py-5 text-center text-white shadow-xl md:-right-6">

                <p className="text-3xl font-bold">
                  ❤️
                </p>

                <p className="mt-1 text-sm font-semibold">
                  Made With Love
                </p>

              </div>

            </div>


            {/* About Content */}
            <div>

              <p className="font-semibold uppercase tracking-wider text-orange-600">
                About Peruchi Wadi
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900 md:text-5xl">

                Taste the

                <span className="block text-orange-600">
                  Tradition of Maharashtra
                </span>

              </h2>


              <p className="mt-6 leading-8 text-gray-600">
                Welcome to Peruchi Wadi, where traditional Maharashtrian
                flavours come together with delicious food and a warm
                atmosphere.
              </p>


              <p className="mt-4 leading-8 text-gray-600">
                Our menu brings together authentic misal, traditional
                snacks, refreshing beverages and other delicious dishes
                prepared with care and attention to flavour.
              </p>


              {/* Highlights */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">

                {/* Highlight 1 */}
                <div className="flex items-start gap-3">

                  <div className="text-2xl">
                    🌶️
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Authentic Taste
                    </h3>

                    <p className="mt-1 text-sm text-gray-600">
                      Traditional Maharashtrian flavours.
                    </p>

                  </div>

                </div>


                {/* Highlight 2 */}
                <div className="flex items-start gap-3">

                  <div className="text-2xl">
                    🥘
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Fresh Food
                    </h3>

                    <p className="mt-1 text-sm text-gray-600">
                      Freshly prepared delicious dishes.
                    </p>

                  </div>

                </div>


                {/* Highlight 3 */}
                <div className="flex items-start gap-3">

                  <div className="text-2xl">
                    ❤️
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Made With Love
                    </h3>

                    <p className="mt-1 text-sm text-gray-600">
                      Food prepared with care.
                    </p>

                  </div>

                </div>


                {/* Highlight 4 */}
                <div className="flex items-start gap-3">

                  <div className="text-2xl">
                    👨‍👩‍👧‍👦
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Family Friendly
                    </h3>

                    <p className="mt-1 text-sm text-gray-600">
                      A comfortable dining experience.
                    </p>

                  </div>

                </div>

              </div>


              {/* Button */}
              <div className="mt-8">

                <a
                  href="/menu"
                  className="inline-block rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
                >
                  Explore Our Menu
                </a>

              </div>

            </div>

          </div>
        </section>
        {   /* =====================================================
             CUSTOMER REVIEWS
            ===================================================== */}
        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl">

            <div className="text-center">
              <p className="font-semibold uppercase tracking-wider text-orange-600">
                Customer Reviews
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                What Our Customers Say
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Our customers love the authentic taste and traditional flavours
                of Peruchi Wadi.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">

              {/* Review 1 */}
              <div className="rounded-2xl border bg-orange-50 p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 text-lg font-bold text-white">
                    R
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Rahul Patil
                    </h3>

                    <p className="text-sm text-gray-500">
                      Nashik
                    </p>
                  </div>
                </div>

                <div className="mt-4 text-yellow-500">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="mt-4 leading-7 text-gray-600">
                  "The misal was really delicious and spicy. The traditional
                  Maharashtrian taste was amazing."
                </p>

              </div>


              {/* Review 2 */}
              <div className="rounded-2xl border bg-orange-50 p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 text-lg font-bold text-white">
                    P
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Priya Joshi
                    </h3>

                    <p className="text-sm text-gray-500">
                      Nashik
                    </p>
                  </div>
                </div>

                <div className="mt-4 text-yellow-500">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="mt-4 leading-7 text-gray-600">
                  "Loved the food and atmosphere. The misal and snacks were
                  fresh and tasty. Definitely worth visiting."
                </p>

              </div>


              {/* Review 3 */}
              <div className="rounded-2xl border bg-orange-50 p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 text-lg font-bold text-white">
                    A
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Amit Shinde
                    </h3>

                    <p className="text-sm text-gray-500">
                      Nashik
                    </p>
                  </div>
                </div>

                <div className="mt-4 text-yellow-500">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="mt-4 leading-7 text-gray-600">
                  "One of the best places for authentic Maharashtrian food.
                  The misal was excellent and service was good."
                </p>

              </div>

            </div>
          </div>
        </section>
        {/* =====================================================
    RESTAURANT LOCATION
===================================================== */}
        <section className="bg-orange-50 px-6 py-20">
          <div className="mx-auto max-w-7xl">

            <div className="text-center">
              <p className="font-semibold uppercase tracking-wider text-orange-600">
                Visit Us
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                Find Peruchi Wadi
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Visit us in Nashik and enjoy authentic Maharashtrian food.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">

              {/* Location Details */}
              <div className="rounded-3xl bg-white p-8 shadow-md">

                <h3 className="text-2xl font-bold text-gray-900">
                  Peruchi Wadi
                </h3>

                <div className="mt-6 space-y-6">

                  <div className="flex gap-4">
                    <div className="text-2xl">📍</div>

                    <div>
                      <h4 className="font-bold text-gray-900">
                        Address
                      </h4>

                      <p className="mt-1 text-gray-600">
                        Nashik, Maharashtra, India
                      </p>
                    </div>
                  </div>


                  <div className="flex gap-4">
                    <div className="text-2xl">📞</div>

                    <div>
                      <h4 className="font-bold text-gray-900">
                        Phone
                      </h4>

                      <p className="mt-1 text-gray-600">
                        +91 08888082007
                      </p>
                    </div>
                  </div>


                  <div className="flex gap-4">
                    <div className="text-2xl">🕐</div>

                    <div>
                      <h4 className="font-bold text-gray-900">
                        Opening Hours
                      </h4>

                      <p className="mt-1 text-gray-600">
                        Monday - Sunday
                      </p>

                      <p className="text-gray-600">
                        8:00 AM - 10:00 PM
                      </p>
                    </div>
                  </div>

                </div>


                <div className="mt-8">
                  <a
                    href="https://www.google.com/maps/place/Peruchi+Wadi+Chulivarachi+Misal/@20.0526587,73.71621,15z/data=!3m1!4b1!4m6!3m5!1s0x3bddef550a6daebb:0xdf6ed42da1619d5d!8m2!3d20.052659!4d73.7265098!16s%2Fg%2F11qmrbrw1p?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
                  >
                    Get Directions
                  </a>
                </div>

              </div>


              {/* Map Placeholder */}
              <div className="flex min-h-[350px] items-center justify-center rounded-3xl bg-orange-200 shadow-md">

                <div className="text-center">

                  <div className="text-7xl">
                    📍
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-orange-800">
                    Peruchi Wadi
                  </h3>

                  <p className="mt-2 text-orange-700">
                    Makhmalabad Girnare highway, Mungsare, Nashik, Maharashtra 422003
                  </p>

                </div>

              </div>

            </div>

          </div>
        </section>
        {/* =====================================================
    CONTACT SECTION
===================================================== */}
        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl">

            <div className="text-center">

              <p className="font-semibold uppercase tracking-wider text-orange-600">
                Contact Us
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
                Get In Touch
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Have a question or want to make a reservation? Contact us today.
              </p>

            </div>


            <div className="mt-10 grid gap-8 md:grid-cols-2">

              {/* Contact Information */}
              <div className="rounded-3xl bg-orange-50 p-8">

                <h3 className="text-2xl font-bold text-gray-900">
                  Contact Information
                </h3>

                <div className="mt-8 space-y-6">

                  <div className="flex gap-4">
                    <div className="text-2xl">
                      📞
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900">
                        Phone
                      </h4>

                      <p className="mt-1 text-gray-600">
                        +91 08888082007
                      </p>
                    </div>
                  </div>


                  <div className="flex gap-4">
                    <div className="text-2xl">
                      ✉️
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900">
                        Email
                      </h4>

                      <p className="mt-1 text-gray-600">
                        info@peruchiwadi.com
                      </p>
                    </div>
                  </div>


                  <div className="flex gap-4">
                    <div className="text-2xl">
                      📍
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900">
                        Location
                      </h4>

                      <p className="mt-1 text-gray-600">
                        Nashik, Maharashtra, India
                      </p>
                    </div>
                  </div>

                </div>

              </div>


              {/* Contact Form */}
              <form className="rounded-3xl border bg-white p-8 shadow-md">

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Your Name
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-orange-600"
                    />
                  </div>


                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Phone
                    </label>

                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-orange-600"
                    />
                  </div>

                </div>


                <div className="mt-5">

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-orange-600"
                  />

                </div>


                <div className="mt-5">

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Message
                  </label>

                  <textarea
                    rows={5}
                    placeholder="Write your message..."
                    className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-orange-600"
                  />

                </div>


                <button
                  type="submit"
                  className="mt-6 w-full rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>
        </section>
      </main>
      {/* =====================================================
    FOOTER
===================================================== */}
      <footer className="bg-gray-900 px-6 py-12 text-white">

        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">

          {/* Restaurant */}
          <div>

            <h3 className="text-2xl font-bold text-orange-500">
              Peruchi Wadi
            </h3>

            <p className="mt-4 leading-7 text-gray-400">
              Authentic Maharashtrian food and traditional
              Chulivarachi Misal in Nashik.
            </p>

          </div>


          {/* Quick Links */}
          <div>

            <h4 className="font-bold">
              Quick Links
            </h4>

            <div className="mt-4 space-y-3">

              <a
                href="/"
                className="block text-gray-400 transition hover:text-orange-500"
              >
                Home
              </a>

              <a
                href="/menu"
                className="block text-gray-400 transition hover:text-orange-500"
              >
                Menu
              </a>

              <a
                href="/reservation"
                className="block text-gray-400 transition hover:text-orange-500"
              >
                Reservation
              </a>

              <a
                href="/contact"
                className="block text-gray-400 transition hover:text-orange-500"
              >
                Contact
              </a>

            </div>

          </div>


          {/* Services */}
          <div>

            <h4 className="font-bold">
              Services
            </h4>

            <div className="mt-4 space-y-3 text-gray-400">

              <p>
                🍽️ Dine In
              </p>

              <p>
                🛍️ Takeaway
              </p>

              <p>
                🛵 Food Ordering
              </p>

              <p>
                📅 Table Reservation
              </p>

            </div>

          </div>


          {/* Contact */}
          <div>

            <h4 className="font-bold">
              Contact
            </h4>

            <div className="mt-4 space-y-3 text-gray-400">

              <p>
                📍 Nashik, Maharashtra
              </p>

              <p>
                📞+91 08888082007

              </p>

              <p>
                ✉️ info@peruchiwadi.com
              </p>

            </div>

          </div>

        </div>


        {/* Bottom */}
        <div className="mx-auto mt-10 max-w-7xl border-t border-gray-700 pt-6 text-center">

          <p className="text-sm text-gray-400">
            © 2026 Peruchi Wadi. All Rights Reserved.
          </p>

        </div>

      </footer>
    </>
  );
}