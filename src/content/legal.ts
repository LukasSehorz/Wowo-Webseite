// Imprint and privacy policy (12.10.2026). Facts about the client come from config/site.ts; the
// privacy policy describes what the code actually does. Any change to hosting, the order form or
// embedded content has to be reflected here. Legal research and open points: Akte im Vault.

import { site } from "@/config/site";

export type LegalLink = { label: string; href: string };
export type LegalText = string | (string | LegalLink)[];
/** a paragraph, an address block (one entry per line), a bulleted list or a highlighted box */
export type LegalBlock =
  | LegalText
  | { lines: LegalText[] }
  | { list: LegalText[] }
  | { box: { title: string; text: LegalText[] } };
export type LegalSection = { heading: string; blocks: LegalBlock[] };
export type LegalItem = { label: string; value: LegalBlock };

const link = (href: string, label = href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")): LegalLink => ({
  label,
  href,
});

const email = site.contact.email ?? "";
const phone = site.contact.phone;
const [street, city] = (site.contact.address ?? "").split(", ");
const partners = "Wolfgang Brandmaier und Sebastian Rauscher";

const healthOffice: LegalText[] = [
  "Landratsamt Mühldorf a. Inn, Gesundheitsamt",
  "Töginger Straße 18, 84453 Mühldorf a. Inn",
  [link("https://www.lra-mue.de/")],
];

export const imprint = {
  heading: "Impressum",
  basis: "Angaben nach § 5 DDG",
  items: [
    { label: "Anbieter", value: site.name },
    { label: "Rechtsform", value: "Gesellschaft bürgerlichen Rechts (GbR)" },
    { label: "Vertretungsberechtigte Gesellschafter", value: partners },
    { label: "Anschrift", value: { lines: [street, city] } },
    ...(phone ? [{ label: "Telefon", value: [link(`tel:${phone.replace(/\s/g, "")}`, phone)] }] : []),
    { label: "E-Mail", value: [link(`mailto:${email}`, email)] },
    ...(site.legal.businessId ? [{ label: "Wirtschafts-Identifikationsnummer", value: site.legal.businessId }] : []),
  ] satisfies LegalItem[],
  sections: [
    {
      heading: "Berufsrechtliche Angaben",
      blocks: [
        `${partners} führen die gesetzliche Berufsbezeichnung „Physiotherapeut“, verliehen in der Bundesrepublik Deutschland.`,
        [
          "Es gelten das Masseur- und Physiotherapeutengesetz (MPhG) und die Ausbildungs- und Prüfungsverordnung für Physiotherapeuten (PhysTh-APrV), abrufbar unter ",
          link("https://www.gesetze-im-internet.de/mphg/"),
          " und ",
          link("https://www.gesetze-im-internet.de/physth-aprv/"),
          ".",
        ],
        "Wolfgang Brandmaier ist Heilpraktiker. Sebastian Rauscher ist Heilpraktiker, beschränkt auf das Gebiet der Physiotherapie. Beide haben die Erlaubnis nach § 1 des Heilpraktikergesetzes in der Bundesrepublik Deutschland erhalten.",
        [
          "Für die Heilpraktiker gelten das Heilpraktikergesetz (HeilprG) und die Erste Durchführungsverordnung zum Heilpraktikergesetz, abrufbar unter ",
          link("https://www.gesetze-im-internet.de/heilprg/"),
          " und ",
          link("https://www.gesetze-im-internet.de/heilprgdv_1/"),
          ".",
        ],
      ],
    },
    {
      heading: "Aufsichtsbehörde für die Heilpraktikertätigkeit",
      blocks: [{ lines: healthOffice }],
    },
    {
      heading: "Hinweis zu KI-Inhalten",
      blocks: [
        "Teile der Inhalte dieser Webseite wurden mit Hilfe künstlicher Intelligenz erstellt. Das betrifft vor allem einige Bilder. Sie zeigen den Ablauf der Anpassung und die Einlagen beispielhaft.",
        "Alle Inhalte haben wir vor der Veröffentlichung geprüft.",
      ],
    },
    {
      heading: "Verbraucherstreitbeilegung",
      blocks: [
        "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      ],
    },
  ] satisfies LegalSection[],
};

const mailLink = link(`mailto:${email}`, email);

export const privacy = {
  // soft hyphen: the word may break on narrow screens
  heading: "Datenschutz\u00ADerklärung",
  asOf: "Stand 1. Dezember 2026",
  sections: [
    {
      heading: "Verantwortlicher",
      blocks: [
        "Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Webseite ist die",
        {
          lines: [site.name, `vertreten durch die Gesellschafter ${partners}`, street, city, ["E-Mail ", mailLink]],
        },
      ],
    },
    {
      heading: "Das Wichtigste in Kürze",
      blocks: [
        "Diese Webseite setzt keine Cookies, nutzt keine Analyse- oder Trackingdienste und bindet keine Inhalte anderer Anbieter ein. Personenbezogene Daten verarbeiten wir nur, soweit es für die Auslieferung der Seite nötig ist und wenn Sie uns eine Anfrage senden.",
      ],
    },
    {
      heading: "Betreuung, Hosting und Auslieferung der Webseite",
      blocks: [
        `Die Webseite betreut für uns die Webagentur ${site.agency}. SvH Consulting betreibt die Seite über ihr Konto bei Netlify. SvH Consulting ist dabei als Auftragsverarbeiter nach Art. 28 DSGVO für uns tätig, Netlify ist als weiterer Auftragsverarbeiter eingebunden.`,
        "Gehostet wird die Webseite bei Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA. Netlify liefert Seiten, Bilder und Videos über ein weltweites Servernetz aus.",
        "Bei jedem Aufruf verarbeitet Netlify technisch notwendige Daten, die Ihr Browser übermittelt. Dazu gehören die folgenden Angaben.",
        {
          list: [
            "IP-Adresse",
            "Datum und Uhrzeit des Aufrufs",
            "aufgerufene Adresse (URL)",
            "Adresse der zuvor besuchten Seite (Referrer), sofern Ihr Browser sie übermittelt",
            "Browsertyp und Betriebssystem (User-Agent)",
          ],
        },
        "Ohne diese Daten kann die Seite nicht ausgeliefert werden. Zweck ist, die Webseite auszuliefern, ihre Sicherheit und Stabilität zu gewährleisten und Angriffe zu erkennen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in einer sicheren und funktionsfähigen Webseite (Erwägungsgrund 49 DSGVO).",
        "Netlify nutzt die Zugriffsprotokolle für Auslieferung und Sicherheit der Webseite. Wir selbst werten sie nicht aus. Die Speicherdauer dieser Protokolle legt Netlify fest. Eine feste Frist nennt Netlify öffentlich nicht. Nach den Angaben von Netlify bleiben die Daten nur so lange gespeichert, wie es für diese Zwecke und für gesetzliche Pflichten erforderlich ist. Danach löscht Netlify sie. Protokolle der Server-Funktion bewahrt Netlify höchstens sieben Tage auf.",
        "Netlify verarbeitet Daten auch in den USA, dazu mehr im Abschnitt „Empfänger und Übermittlung in die USA“.",
      ],
    },
    {
      heading: "Schriftart",
      blocks: [
        "Die Schrift Poppins wird zusammen mit der Webseite von Netlify ausgeliefert. Beim Aufruf entsteht keine Verbindung zu Google oder anderen Schriftanbietern.",
      ],
    },
    {
      heading: "Bestellanfrage für Gutscheine",
      blocks: [
        "Über das Formular auf der Seite Gutscheine können Sie unverbindlich ein Angebot anfordern. Dabei verarbeiten wir die Angaben, die Sie eintragen.",
        {
          list: [
            "Unternehmen, Ansprechperson und E-Mail-Adresse (Pflichtangaben)",
            "Telefonnummer und Nachricht (freiwillig)",
            "gewünschte Anzahl der Gutscheine und der daraus berechnete Preis",
          ],
        },
        "Wir nutzen die Angaben, um Ihre Anfrage zu bearbeiten, Ihnen ein Angebot zu senden und Rückfragen zu klären. Kommt ein Auftrag zustande, verarbeiten wir sie auch zu dessen Abwicklung. Fragen Sie für sich selbst an, etwa als Einzelunternehmer, ist Rechtsgrundlage Art. 6 Abs. 1 lit. b DSGVO. Fragen Sie für ein Unternehmen an, ist Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt darin, Anfragen und Aufträge von Unternehmen zu bearbeiten.",
        "Mit dem Kästchen am Formular bestätigen Sie, dass Sie diese Datenschutzerklärung zur Kenntnis genommen haben. Das ist keine Einwilligung. Die Verarbeitung stützt sich auf die oben genannten Rechtsgrundlagen.",
        "Das Formular schickt Ihre Angaben an keinen Server. Ihr Browser prüft die Eingaben und öffnet Ihr E-Mail-Programm mit einer fertigen E-Mail an uns. Erst wenn Sie diese E-Mail selbst abschicken, erhalten wir Ihre Angaben. Dabei verarbeitet auch Ihr eigener E-Mail-Anbieter die Nachricht, und zwar nach seinen Bedingungen.",
        "Ohne die Pflichtangaben können wir Ihre Anfrage nicht bearbeiten. Gesetzlich oder vertraglich sind Sie zur Angabe nicht verpflichtet.",
        "Kommt kein Auftrag zustande, löschen wir Ihre Anfrage, sobald sie erledigt ist, spätestens sechs Monate nach dem letzten Kontakt. Kommt ein Auftrag zustande, bewahren wir die Unterlagen so lange auf, wie es das Steuerrecht verlangt (§ 147 AO), Geschäftsbriefe sechs Jahre und Buchungsbelege acht Jahre. Rechtsgrundlage dafür ist Art. 6 Abs. 1 lit. c DSGVO.",
      ],
    },
    {
      heading: "Kontakt per E-Mail",
      blocks: [
        "Schreiben Sie uns eine E-Mail, verarbeiten wir Ihre Adresse und den Inhalt der Nachricht, um Ihr Anliegen zu beantworten. Schreiben Sie für sich selbst und geht es um einen Auftrag oder eine Anfrage dazu, ist Rechtsgrundlage Art. 6 Abs. 1 lit. b DSGVO. Schreiben Sie für ein Unternehmen oder in einer anderen Sache, ist Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt darin, Anfragen zu beantworten. Für die Speicherdauer gilt dasselbe wie bei der Bestellanfrage.",
        "Schicken Sie uns Angaben zu Ihrer Gesundheit, etwa vor einem Termin, verarbeiten wir sie nur, um Ihre Untersuchung und Versorgung vorzubereiten. Rechtsgrundlage ist Art. 9 Abs. 2 lit. h DSGVO in Verbindung mit § 22 Abs. 1 Nr. 1 lit. b BDSG. Am besten besprechen Sie solche Angaben erst im Termin.",
        "Unser Postfach liegt bei der IONOS SE, Elgendorfer Straße 57, 56410 Montabaur. Dorthin gelangen auch die Bestellanfragen aus dem Formular.",
      ],
    },
    {
      heading: "Empfänger und Übermittlung in die USA",
      blocks: [
        "Empfänger Ihrer Daten sind unsere Auftragsverarbeiter SvH Consulting, Netlify und IONOS. Kommt ein Auftrag zustande, erhält gegebenenfalls unsere Steuerberatung die Unterlagen für die Buchhaltung. Darüber hinaus geben wir Daten nur weiter, wenn ein Gesetz es verlangt oder wenn wir Rechtsansprüche durchsetzen oder abwehren müssen.",
        [
          "Netlify sitzt in den USA und verarbeitet Daten auch dort. Netlify ist nach dem EU-U.S. Data Privacy Framework zertifiziert. Für zertifizierte Unternehmen hat die EU-Kommission ein angemessenes Datenschutzniveau festgestellt (Angemessenheitsbeschluss vom 10. Juli 2023, Art. 45 DSGVO). Die Zertifizierung können Sie unter ",
          link("https://www.dataprivacyframework.gov/list", "dataprivacyframework.gov"),
          " prüfen.",
        ],
        "Zur Absicherung gelten zwischen SvH Consulting und Netlify außerdem die Standardvertragsklauseln der EU-Kommission (Art. 46 Abs. 2 lit. c DSGVO). Eine Kopie erhalten Sie auf Anfrage bei uns.",
      ],
    },
    {
      heading: "Cookies und Speicher im Browser",
      blocks: ["Diese Webseite setzt keine Cookies und legt keine Daten in Ihrem Browser ab."],
    },
    {
      heading: "Links zu anderen Webseiten",
      blocks: [
        "Die Seite verlinkt auf andere Webseiten, etwa auf Studien bei doi.org und auf den Hersteller Formthotics. Erst wenn Sie einen Link anklicken, verarbeitet der jeweilige Anbieter Ihre Daten, und zwar nach seiner eigenen Datenschutzerklärung.",
      ],
    },
    {
      heading: "Ihre Rechte",
      blocks: [
        "Sie haben uns gegenüber das Recht auf",
        {
          list: [
            "Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)",
            "Berichtigung unrichtiger Daten (Art. 16 DSGVO)",
            "Löschung (Art. 17 DSGVO)",
            "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
            "Datenübertragbarkeit (Art. 20 DSGVO)",
            "Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)",
          ],
        },
        ["Dafür genügt eine E-Mail an ", mailLink, "."],
        {
          box: {
            title: "Widerspruchsrecht nach Art. 21 DSGVO",
            text: [
              "Verarbeiten wir Ihre Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, können Sie dieser Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.",
              ["Der Widerspruch ist formlos möglich, zum Beispiel per E-Mail an ", mailLink, "."],
            ],
          },
        },
      ],
    },
    {
      heading: "Beschwerde bei der Aufsichtsbehörde",
      blocks: [
        "Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, wenn Sie meinen, dass wir Ihre Daten rechtswidrig verarbeiten (Art. 77 DSGVO). Für uns zuständig ist das",
        {
          lines: [
            "Bayerische Landesamt für Datenschutzaufsicht (BayLDA)",
            "Promenade 18, 91522 Ansbach",
            [link("https://www.lda.bayern.de/")],
          ],
        },
      ],
    },
    {
      heading: "Automatisierte Entscheidungen",
      blocks: [
        "Wir treffen keine automatisierten Entscheidungen im Sinne von Art. 22 DSGVO und erstellen keine Profile.",
      ],
    },
    {
      heading: "Änderungen",
      blocks: [
        "Wir passen diese Datenschutzerklärung an, wenn sich die Webseite oder die Rechtslage ändert. Es gilt die jeweils hier veröffentlichte Fassung.",
      ],
    },
  ] satisfies LegalSection[],
};
