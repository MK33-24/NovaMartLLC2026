"use server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { validEmail } from "@/lib/customer-auth";

const TOPICS = ["Order help", "Product question", "Delivery and tracking", "Returns and refunds", "Business or wholesale", "Other"];
const clean = (v, max) => String(v || "").trim().slice(0, max);

export async function sendContact(formData) {
  // Honeypot: bot ra ei hidden field e kichu bhore, tokhon chupchap "sent" dekhai
  if (formData.get("website_hp")) redirect("/contact?sent=1");

  const name = clean(formData.get("name"), 80);
  const email = clean(formData.get("email"), 120).toLowerCase();
  const phone = clean(formData.get("phone"), 25);
  const company = clean(formData.get("company"), 120);
  const website = clean(formData.get("website"), 200);
  const topic = clean(formData.get("topic"), 60);
  const message = clean(formData.get("message"), 2000);
  const consent = formData.get("consent") === "on";

  const fail = (msg) => redirect("/contact?error=" + encodeURIComponent(msg));
  if (!name) fail("Please enter your full name.");
  if (!validEmail(email)) fail("Please enter a valid email address.");
  if (!TOPICS.includes(topic)) fail("Please choose what you need help with.");
  if (message.length < 10) fail("Please write a message of at least 10 characters.");
  if (!consent) fail("Please tick the box to agree to be contacted.");

  await db.contactMessage.create({ data: { name, email, phone, company, website, topic, message } });
  redirect("/contact?sent=1");
}
