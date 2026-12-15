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
      <LegalPage heading={privacy.heading}>
        <LegalSections sections={privacy.sections} />
        {/* date and seal of the client's data protection advisor (GUARDIUM), as at the end of his text */}
        <p className="mt-10 text-base font-semibold leading-[1.6]">{privacy.updated}</p>
        <div className="mt-8 flex items-center gap-5 border-t border-line pt-8">
          <Image src={privacy.seal.src} alt={privacy.seal.alt} width={120} height={120} className="h-[120px] w-[120px] shrink-0" />
          <p className="text-base font-semibold leading-normal">
            {privacy.seal.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
      </LegalPage>
      <TrustStrip />
    </>
  );
}
