"use server";

// Not wired up at the moment: the configurator opens a prepared e-mail instead (orderFromForm in
// lib/order-mail.ts). This action stays for the later switch to sending through Resend.

import { site } from "@/config/site";
import {
  LIMITS,
  composeOrder,
  quote,
  validateOrder,
  type OrderRequest,
  type OrderState,
  type OrderValues,
} from "@/lib/order";

const multiline = (data: FormData, name: string, limit: number) =>
  String(data.get(name) ?? "")
    .trim()
    .slice(0, limit);

// single-line fields never contain line breaks or tabs, whatever a crafted request sends
const text = (data: FormData, name: string, limit: number) => multiline(data, name, limit).replace(/\s+/g, " ");

/**
 * Order request of the voucher configurator. Every value is re-validated here and the price is
 * recalculated from the configuration, nothing the browser calculated is trusted.
 */
export async function submitOrder(previous: OrderState, data: FormData): Promise<OrderState> {
  const attempt = previous.status === "success" ? 1 : previous.attempt + 1;
  const values: OrderValues = {
    company: text(data, "company", LIMITS.text),
    contact: text(data, "contact", LIMITS.text),
    email: text(data, "email", LIMITS.text),
    phone: text(data, "phone", LIMITS.text),
    message: multiline(data, "message", LIMITS.message),
    consent: data.get("consent") === "on",
  };

  const errors = validateOrder(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", attempt, errors, values };

  const quantity = Number(data.get("quantity"));
  if (!Number.isInteger(quantity) || quote(quantity).quantity !== quantity) {
    return { status: "failed", attempt, values };
  }

  const request: OrderRequest = { ...values, quote: quote(quantity) };

  // Honeypot: people never see this field. Bots get the success view, nothing is delivered.
  if (text(data, "website", LIMITS.text)) return { status: "success", request };

  try {
    await deliver(request);
  } catch (error) {
    console.error("[Bestellanfrage] Versand fehlgeschlagen", error);
    return { status: "failed", attempt, values };
  }
  return { status: "success", request };
}

/**
 * Pluggable delivery. With RESEND_API_KEY and ORDER_TO_EMAIL the request goes out through
 * Resend's REST API (ORDER_FROM_EMAIL must be a sender verified there). Without them the live
 * site reports a failure, so nobody sees a success view for a request that never arrives and no
 * personal data ends up in the server log. The demo mode (request logged on the server) runs in
 * `next dev` and with ORDER_DEMO=1, e.g. for the browser checks against `next start`.
 */
async function deliver(request: OrderRequest): Promise<void> {
  const { RESEND_API_KEY: apiKey, ORDER_TO_EMAIL: to, ORDER_FROM_EMAIL: from } = process.env;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production" && process.env.ORDER_DEMO !== "1") {
      throw new Error("Kein Versand konfiguriert (RESEND_API_KEY, ORDER_TO_EMAIL)");
    }
    console.info(`[Bestellanfrage] Demo-Modus, kein Versand konfiguriert\n${composeOrder(request)}`);
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: from ?? `${site.shortName} <onboarding@resend.dev>`,
      to: [to],
      reply_to: request.email,
      subject: `Bestellanfrage: ${request.quote.quantity} Gutscheine, ${request.company}`,
      text: composeOrder(request),
    }),
  });

  if (!response.ok) throw new Error(`Resend antwortet mit ${response.status}`);
}
