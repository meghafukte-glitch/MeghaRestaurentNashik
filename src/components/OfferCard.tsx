interface OfferCardProps {
  title: string;
  description: string;
  discount: string;
  emoji: string;
}

export default function OfferCard({
  title,
  description,
  discount,
  emoji,
}: OfferCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-orange-600 p-8 text-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* Decorative Circle */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />

      <div className="relative">
        <div className="text-5xl">
          {emoji}
        </div>

        <div className="mt-5 inline-block rounded-full bg-white px-4 py-2 text-sm font-bold text-orange-600">
          {discount}
        </div>

        <h3 className="mt-5 text-2xl font-bold">
          {title}
        </h3>

        <p className="mt-3 leading-7 text-orange-50">
          {description}
        </p>

        <button className="mt-6 rounded-lg bg-white px-5 py-3 font-semibold text-orange-600 transition hover:bg-orange-50">
          Order Now
        </button>
      </div>
    </div>
  );
}