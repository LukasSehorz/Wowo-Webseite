import { LegalBlockView, LegalList, LegalPage, LegalSections } from "@/components/layout/LegalPage";
import { TrustStrip } from "@/components/layout/TrustStrip";
import { seo } from "@/content/global";
import { imprint } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...seo.imprint, path: "/impressum", index: false });

export default function ImprintPage() {
  return (
    <>
      <LegalPage heading={imprint.heading}>
        <h2 className="title-sm mb-5">{imprint.basis}</h2>
        <LegalList
          items={imprint.items.map((item) => ({ label: item.label, value: <LegalBlockView block={item.value} inline /> }))}
        />
        <div className="mt-12">
          <LegalSections sections={imprint.sections} />
        </div>
      </LegalPage>
      <TrustStrip />
    </>
  );
}
