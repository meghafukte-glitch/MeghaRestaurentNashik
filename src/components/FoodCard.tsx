"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Food } from "../type/food";
import { useCart } from "../context/CartContext";

interface FoodCardProps {
  food: Food;
}

export default function FoodCard({ food }: FoodCardProps) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart(food);
    router.push("/cart");
  };

  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Image */}
      <div className="relative h-56 w-full overflow-hidden bg-orange-100">

        <Image
          src={food.image}
          alt={food.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />

        {food.isSpecial && (
          <div className="absolute left-4 top-4 rounded-full bg-orange-600 px-3 py-1 text-xs font-bold text-white">
            ⭐ Special
          </div>
        )}

      </div>

      {/* Content */}
      <div className="p-5">

        <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
          {food.category}
        </p>

        <h3 className="mt-2 text-xl font-bold text-gray-900">
          {food.name}
        </h3>

        <p className="mt-2 min-h-[48px] text-sm leading-6 text-gray-600">
          {food.description}
        </p>

        {/* Rating */}
        <div className="mt-4 flex items-center gap-2">
          <span className="text-yellow-500">⭐</span>

          <span className="font-semibold text-gray-800">
            {food.rating}
          </span>

          <span className="text-sm text-gray-500">
            / 5
          </span>
        </div>

        {/* Price + Add */}
        <div className="mt-5 flex items-center justify-between">

          <div>
            <p className="text-sm text-gray-500">
              Price
            </p>

            <p className="text-2xl font-bold text-orange-600">
              ₹{food.price}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            className="rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white transition hover:bg-orange-700 active:scale-95"
          >
            🛒 Add
          </button>

        </div>

      </div>

    </div>
  );
}