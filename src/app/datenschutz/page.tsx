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
      </LegalPage>
      <TrustStrip />
    </>
  );
}
