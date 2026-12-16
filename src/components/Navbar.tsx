"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-orange-600"
        >
          🍽️ Peruchi Wadi
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="font-medium text-gray-700 transition hover:text-orange-600"
          >
            Home
          </Link>

          <Link
            href="/menu"
            className="font-medium text-gray-700 transition hover:text-orange-600"
          >
            Menu
          </Link>

          <Link
            href="/reservation"
            className="font-medium text-gray-700 transition hover:text-orange-600"
          >
            Reservation
          </Link>

          <Link
            href="/contact"
            className="font-medium text-gray-700 transition hover:text-orange-600"
          >
            Contact
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="font-medium text-gray-700 transition hover:text-orange-600"
          >
            🛒 Cart
          </Link>

          {/* Login */}
          <Link
            href="/login"
            className="rounded-lg bg-orange-600 px-5 py-2.5 font-medium text-white transition hover:bg-orange-700"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-2xl md:hidden"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">

            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="font-medium text-gray-700"
            >
              Home
            </Link>

            <Link
              href="/menu"
              onClick={() => setIsMenuOpen(false)}
              className="font-medium text-gray-700"
            >
              Menu
            </Link>

            <Link
              href="/reservation"
              onClick={() => setIsMenuOpen(false)}
              className="font-medium text-gray-700"
            >
              Reservation
            </Link>

            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="font-medium text-gray-700"
            >
              Contact
            </Link>

            <Link
              href="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="font-medium text-gray-700"
            >
              🛒 Cart
            </Link>

            <Link
              href="/login"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg bg-orange-600 px-5 py-2.5 text-center font-medium text-white"
            >
              Login
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}