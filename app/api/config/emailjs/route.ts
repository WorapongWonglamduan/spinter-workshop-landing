import { NextResponse } from "next/server";

// EmailJS IDs for the contact form, read from the server's runtime env at
// request time. They have no NEXT_PUBLIC_ prefix, so Next.js never inlines
// them at build time: changing them in the server's .env +
// `docker compose up -d app` takes effect without a rebuild, and the landing
// pages themselves stay statically rendered. These are EmailJS's public IDs
// (they end up in the browser either way), not secrets.
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    serviceId: process.env.EMAILJS_SERVICE_ID ?? null,
    templateId: process.env.EMAILJS_TEMPLATE_ID ?? null,
    publicKey: process.env.EMAILJS_PUBLIC_KEY ?? null,
  });
}
