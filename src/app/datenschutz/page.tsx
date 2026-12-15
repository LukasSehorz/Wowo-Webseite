import Image from "next/image";
import { LegalPage, LegalSections } from "@/components/layout/LegalPage";
import { TrustStrip } from "@/components/layout/TrustStrip";
import { seo } from "@/content/global";
import { privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...seo.privacy, path: "/datenschutz", index: false });

export default function PrivacyPage() {
  return (
    <>
      <LegalPage heading={privacy.heading} asOf={privacy.asOf}>
        <LegalSections sections={privacy.sections} numbered />
        {/* seal of the client's data protection advisor (GUARDIUM), sent with the text on 10.12.2026 */}
        <div className="mt-12 flex items-center gap-5 border-t border-line pt-8">
          <Image src={privacy.seal.src} alt={privacy.seal.alt} width={120} height={120} className="h-[120px] w-[120px] shrink-0" />
          <p className="text-base leading-normal">{privacy.seal.text}</p>
        </div>
      </LegalPage>
      <TrustStrip />
    </>
  );
}
