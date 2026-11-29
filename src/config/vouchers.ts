// Voucher pricing. All amounts are final prices in euro per voucher. The client is a small
// business under § 19 UStG and shows no VAT, so there is no VAT rate and no net/gross split.
// Price confirmed by the client on 25.11.2026: 140 € per voucher (normal price for one fitting),
// no volume tiers. Companies get an individual offer on request, `priceNote` says so next to
// every price.

export type VolumeTier = {
  id: string;
  label: string;
  min: number;
  max: number | null;
  pricePerVoucher: number;
};

export const vouchers = {
  showPriceNote: true,
  priceNote: "Für Unternehmen erstellen wir auf Anfrage ein individuelles Angebot.",
  quantity: { min: 1, max: 500, default: 25, quickPicks: [10, 25, 50, 100] },
  tiers: [
    { id: "t1", label: "je Gutschein", min: 1, max: null, pricePerVoucher: 140 },
  ] satisfies VolumeTier[],
  // TODO(client): confirm the response time promised after an order request (copy deck 3.6)
  responseTime: "zwei Werktagen",
  // Face of the voucher card (copy deck 1.9)
  card: {
    title: "Gutschein",
    scope: "Untersuchung, Einlagen, Anpassung",
    codeLabel: "Code",
    code: "BR-2026-0001",
    issuer: "Brandmaier & Rauscher Einlagen",
  },
} as const;

export function tierForQuantity(quantity: number): VolumeTier {
  const match = vouchers.tiers.find((tier) => quantity >= tier.min && (tier.max === null || quantity <= tier.max));
  return match ?? vouchers.tiers[0];
}
