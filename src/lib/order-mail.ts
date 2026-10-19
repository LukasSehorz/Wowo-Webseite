// Order request without a server: the configurator validates in the browser and opens the visitor's
// mail program with a prepared e-mail to the client. Sending through Resend (app/gutscheine/actions.ts)
// comes later; until then nothing leaves the browser before the visitor sends the e-mail himself.

import { site } from "@/config/site";
import { LIMITS, composeOrder, quote, validateOrder, type OrderRequest, type OrderState, type OrderValues } from "@/lib/order";

const multiline = (data: FormData, name: string, limit: number) =>
  String(data.get(name) ?? "")
    .trim()
    .slice(0, limit);

const text = (data: FormData, name: string, limit: number) => multiline(data, name, limit).replace(/\s+/g, " ");

/** `mailto:` link with recipient, subject and the request as plain text. */
export function orderMailHref(request: OrderRequest): string {
  const subject = `Bestellanfrage ${request.quote.quantity} Gutscheine, ${request.company}`;
  const body = ["Guten Tag,", "", "hiermit fragen wir unverbindlich ein Angebot an.", "", composeOrder(request)].join("\n");
  // RFC 6068: line breaks as CRLF, everything percent-encoded
  const encode = (value: string) => encodeURIComponent(value.replace(/\r?\n/g, "\r\n"));
  return `mailto:${site.contact.email}?subject=${encode(subject)}&body=${encode(body)}`;
}

/** Same contract as the server action, so the configurator keeps its error and success views. */
export function orderFromForm(previous: OrderState, data: FormData): OrderState {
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

  const request: OrderRequest = { ...values, quote: quote(Number(data.get("quantity"))) };

  // Honeypot: people never see this field. Bots get the success view, no mail program opens.
  if (!text(data, "website", LIMITS.text)) window.location.href = orderMailHref(request);
  return { status: "success", request };
}
