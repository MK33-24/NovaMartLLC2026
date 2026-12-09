"use client";
import Link from "next/link";
import { Visual } from "./ProductCard";
import { useStore } from "./Store";

export default function ProductDetail({ p }) {
  const { open } = useStore();
  const hasOld = p.oldPrice && p.oldPrice > p.price;
  const out = p.stock <= 0;
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-ink/60 mb-6">
        <Link href="/" className="hover:text-plum">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/#shop" className="hover:text-plum">{p.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{p.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl overflow-hidden bg-white border border-line">
          {p.image ? (
            <img src={p.image} alt={p.name} className="w-full aspect-square object-cover" />
          ) : (
            <Visual p={p} className="w-full aspect-square" />
          )}
        </div>

        <div>
          <p className="text-sm text-ink/60 mb-1">{p.category}</p>
          <h1 className="font-head text-3xl text-plum mb-3">{p.name}</h1>
          <p className="text-2xl font-semibold mb-4">
            {hasOld && <s className="text-ink/50 text-lg mr-3">${p.oldPrice.toLocaleString()}</s>}
            ${p.price.toLocaleString()}
          </p>
          {p.freeDelivery ? <p className="text-sm text-green-700 mb-4">Free delivery</p> : <p className="text-sm text-ink/70 mb-4">Delivery charge: ${p.shipping}</p>}
          {p.desc && <p className="whitespace-pre-line text-ink/80 leading-relaxed mb-6">{p.desc}</p>}

          <button
            onClick={() => open("quick", p)}
            disabled={out}
            className="w-full rounded-md bg-[#7B5A4A] text-white font-semibold py-3 disabled:opacity-40"
          >
            {out ? "Out of stock" : "Select options and add to cart"}
          </button>
          <Link href="/#shop" className="block text-center text-sm underline text-plum mt-4">Continue shopping</Link>
        </div>
      </div>
    </section>
  );
}
