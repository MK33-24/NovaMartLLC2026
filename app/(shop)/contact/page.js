import { getSettings } from "@/lib/settings";
import { EMAIL, SHOP_NAME } from "@/lib/config";
import { sendContact } from "./actions";

export const metadata = {
  title: "Contact Us",
  description: "Contact Nova Mart LLC for order help, product questions, delivery and returns. Email, phone and office details.",
  alternates: { canonical: "/contact" },
};
export const dynamic = "force-dynamic";

const TOPICS = ["Order help", "Product question", "Delivery and tracking", "Returns and refunds", "Business or wholesale", "Other"];
const field = "w-full rounded-md border border-line bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-plum/30";
const label = "block text-sm font-medium text-ink mb-1";

export default async function ContactPage({ searchParams }) {
  const s = await getSettings();
  const sp = await searchParams;
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <h1 className="font-head text-3xl sm:text-4xl text-plum mb-2">Contact Us</h1>
      <p className="text-ink/70 mb-8">Questions about an order, a product or a delivery? Send us a message and our team will reply within one business day.</p>

      {sp?.sent && (
        <div className="mb-6 rounded-md border border-green-600/30 bg-green-50 px-4 py-3 text-green-800">Thank you! Your message has been sent. We will reply soon.</div>
      )}
      {sp?.error && (
        <div className="mb-6 rounded-md border border-red-600/30 bg-red-50 px-4 py-3 text-red-800">{sp.error}</div>
      )}

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <form action={sendContact} className="bg-white border border-line rounded-xl p-5 sm:p-7 space-y-4">
          <h2 className="font-head text-xl text-plum">Send us a message</h2>

          {/* Honeypot: user ra dekhe na */}
          <input name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="name">Full name <span className="text-red-600">*</span></label>
              <input id="name" name="name" required maxLength={80} autoComplete="name" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="email">Email <span className="text-red-600">*</span></label>
              <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@example.com" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="phone">Phone (optional)</label>
              <input id="phone" name="phone" type="tel" maxLength={25} autoComplete="tel" placeholder="(505) 575-0608" className={field} />
            </div>
            <div>
              <label className={label} htmlFor="company">Company (optional)</label>
              <input id="company" name="company" maxLength={120} autoComplete="organization" className={field} />
            </div>
          </div>

          <div>
            <label className={label} htmlFor="website">Website (optional)</label>
            <input id="website" name="website" type="url" maxLength={200} placeholder="https://" className={field} />
          </div>

          <div>
            <label className={label} htmlFor="topic">What can we help you with? <span className="text-red-600">*</span></label>
            <select id="topic" name="topic" required defaultValue="" className={field}>
              <option value="" disabled>Select an option</option>
              {TOPICS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className={label} htmlFor="message">Message <span className="text-red-600">*</span></label>
            <textarea id="message" name="message" required minLength={10} maxLength={2000} rows={6} className={field} />
          </div>

          <label className="flex gap-3 text-sm text-ink/80">
            <input type="checkbox" name="consent" required className="mt-1" />
            <span>I agree to be contacted by {SHOP_NAME} by email or phone about my inquiry.</span>
          </label>

          <button type="submit" className="w-full rounded-md bg-plum text-white font-semibold py-3 hover:opacity-90">Send message</button>
          <p className="text-xs text-ink/60 text-center">We only use your details to reply to your inquiry.</p>
        </form>

        <aside className="space-y-6">
          <div className="bg-white border border-line rounded-xl p-5 sm:p-6 space-y-4">
            <h2 className="font-head text-xl text-plum">Get in touch</h2>
            <div>
              <p className="text-xs uppercase tracking-wide text-ink/50">Email</p>
              <a href={`mailto:${EMAIL}`} className="font-semibold text-ink break-all hover:text-plum">{EMAIL}</a>
            </div>
            {s.phone && (
              <div>
                <p className="text-xs uppercase tracking-wide text-ink/50">Phone</p>
                <a href={`tel:${s.phone}`} className="font-semibold text-ink hover:text-plum">{s.phone}</a>
              </div>
            )}
            <div>
              <p className="text-xs uppercase tracking-wide text-ink/50">Support hours</p>
              <p className="text-ink/80">Monday to Friday, 9 AM to 6 PM (Mountain Time)</p>
            </div>
          </div>

          {s.officeAddress && (
            <div className="bg-white border border-line rounded-xl p-5 sm:p-6">
              <h2 className="font-head text-xl text-plum mb-2">Office</h2>
              <p className="text-ink/80 whitespace-pre-line">{s.officeAddress}</p>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
