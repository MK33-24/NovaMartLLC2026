import { SHOP_NAME } from "@/lib/config";

export const metadata = {
  title: "About Us",
  description: "Learn about Nova Mart LLC, an international e-commerce business serving customers in the United States, Canada, Australia and New Zealand.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <h1 className="font-head text-3xl sm:text-4xl text-plum mb-6">About Us – {SHOP_NAME}</h1>

      <div className="space-y-5 text-ink/80 leading-relaxed">
        <p className="text-lg font-semibold text-ink">Welcome to {SHOP_NAME} – Your Trusted Global E-commerce Partner!</p>

        <p>
          {SHOP_NAME} is an international e-commerce business successfully operating across multiple global markets,
          including the United States, Canada, Australia, and New Zealand.
        </p>

        <p>
          We take pride in serving customers across these markets by providing quality products and reliable delivery
          services. With successful business operations and a growing customer base, we are committed to making online
          shopping convenient, secure, and hassle-free.
        </p>

        <p>
          Our goal is to build lasting relationships with customers through product quality, customer satisfaction, and
          dependable service.
        </p>

        <p className="font-semibold text-plum pt-2">Our Global Reach, Your Trusted Shopping Experience.</p>

        <p className="font-semibold text-plum">
          {SHOP_NAME} – Connecting Quality Products with Customers Worldwide.
        </p>
      </div>
    </section>
  );
}
