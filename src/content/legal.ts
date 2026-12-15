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
  | { box: { title: string; text: LegalText[] } }
  | { sub: string };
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

// Privacy policy of the client's data protection advisor (GUARDIUM / HTS Consulting, 10.12.2026), word for
// word as sent. On Lukas' instruction (15.12.2026) only the part on form input was changed: the order form
// opens the visitor's mail program, it does not use Netlify Forms. Phone number from site.contact.phone.
const phoneLine: LegalText[] = phone ? [["Telefon: ", link(`tel:${phone.replace(/\s/g, "")}`, phone)]] : [];

const formSection: LegalBlock[] = [
  { sub: "Verarbeitung von Formulareingaben" },
  "Unser Anfrageformular für Gutscheine sendet Ihre Eingaben an keinen Server. Wenn Sie das Formular absenden, öffnet Ihr Browser Ihr E-Mail-Programm mit einer vorbereiteten E-Mail an uns, die Ihre eingegebenen Formulardaten (z. B. Name, Kontaktdaten, Nachrichteninhalt) enthält. Erst wenn Sie diese E-Mail selbst abschicken, erhalten wir Ihre Angaben per E-Mail. Dabei verarbeitet auch Ihr E-Mail-Anbieter die Nachricht nach seinen eigenen Bedingungen.",
  "Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an einer effizienten und sicheren Bearbeitung der an uns gerichteten Anfragen gemäß Art. 6 Abs. 1 lit. f DSGVO oder auf Ihrer Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO, sofern diese abgefragt wurde.",
  "Die von Ihnen im Formular eingegebenen Daten verbleiben bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihrer Anfrage). Zwingende gesetzliche Bestimmungen, insbesondere handels- und steuerrechtliche Aufbewahrungsfristen, bleiben unberührt.",
];

export const privacy = {
  // soft hyphen: the word may break on narrow screens
  heading: "Datenschutz\u00ADerklärung",
  updated: "Zuletzt aktualisiert am 10.12.2026",
  seal: {
    src: "/images/legal/guardium-siegel-2026-12.png",
    alt: "GUARDIUM Datenschutz Mandantensiegel",
    lines: ["GUARDIUM-Datenschutz Siegel:", "Unsere Website ist DSGVO geprüft."],
  },
  sections: [
    {
      heading: "1. Datenschutz auf einen Blick",
      blocks: [
        { sub: "Allgemeine Hinweise" },
        "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.",
        { sub: "Datenerfassung auf dieser Website" },
        { sub: "Wer ist verantwortlich für die Datenerfassung auf dieser Website?" },
        "Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Abschnitt „Hinweis zur verantwortlichen Stelle“ in dieser Datenschutzerklärung entnehmen.",
        { sub: "Wie erfassen wir Ihre Daten?" },
        "Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben.",
        "Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.",
        { sub: "Wofür nutzen wir Ihre Daten?" },
        "Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden. Sofern über die Website Verträge geschlossen oder angebahnt werden können, werden die übermittelten Daten auch für Vertragsangebote, Bestellungen oder sonstige Auftragsanfragen verarbeitet.",
        { sub: "Welche Rechte haben Sie bezüglich Ihrer Daten?" },
        "Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.",
        "Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns wenden.",
        { sub: "Analyse-Tools und Tools von Drittanbietern" },
        "Beim Besuch dieser Website kann Ihr Surf-Verhalten statistisch ausgewertet werden. Das geschieht vor allem mit sogenannten Analyseprogrammen. Detaillierte Informationen zu diesen Analyseprogrammen finden Sie in der folgenden Datenschutzerklärung.",
      ],
    },
    {
      heading: "2. Hosting",
      blocks: [
        "Wir hosten die Inhalte unserer Website bei folgendem Anbieter:",
        { sub: "Externes Hosting Netlify, Inc." },
        { sub: "Hosting und Content Delivery Network (CDN)" },
        "Netlify betreibt eine Cloud-Plattform zur Bereitstellung und Auslieferung von Webseiten und Webanwendungen über ein weltweit verteiltes Content Delivery Network (CDN). Beim Aufruf unserer Website erfasst Netlify technisch notwendige Server-Logfiles, darunter Ihre IP-Adresse, den Zeitpunkt des Zugriffs, Browser- und Geräteinformationen sowie die abgerufenen Seiten und Ressourcen. Diese Daten werden verarbeitet, um unsere Website zuverlässig auszuliefern, die Stabilität und Sicherheit der Systeme zu gewährleisten sowie Angriffe auf die Infrastruktur abzuwehren.",
        "Das externe Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO). Sofern eine entsprechende Einwilligung abgefragt wurde, erfolgt die Verarbeitung ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG, soweit die Einwilligung die Speicherung von Cookies oder den Zugriff auf Informationen im Endgerät des Nutzers (z. B. Device-Fingerprinting) im Sinne des TDDDG umfasst. Die Einwilligung ist jederzeit widerrufbar.",
        "Unser(e) Hoster wird bzw. werden Ihre Daten nur insoweit verarbeiten, wie dies zur Erfüllung seiner Leistungspflichten erforderlich ist und unsere Weisungen in Bezug auf diese Daten befolgen.",
        "Wir setzen folgende(n) Hoster ein:",
        { lines: ["Netlify, Inc.", "101 2nd Street", "San Francisco, CA 94105 - USA"] },
        { sub: "Auftragsverarbeitung" },
        "Wir haben mit Netlify einen Vertrag über Auftragsverarbeitung (Data Processing Agreement, DPA) gemäß Art. 28 DSGVO geschlossen. Dadurch ist vertraglich sicherstellt, dass Netlify die personenbezogenen Daten unserer Websitebesucher ausschließlich nach unseren Weisungen und unter Einhaltung der Vorgaben der DSGVO verarbeitet.",
        "Da Netlify ein Unternehmen mit Sitz in den USA ist, findet eine Datenübermittlung in ein Drittland statt. Netlify ist unter dem EU-U.S. Data Privacy Framework (DPF) zertifiziert und verpflichtet sich damit zur Einhaltung europäischer Datenschutzstandards. Ergänzend stützt sich der Datentransfer im Rahmen des Auftragsverarbeitungsvertrags auf die Standardvertragsklauseln der Europäischen Kommission gemäß Art. 46 Abs. 2 lit. c DSGVO.",
        ["Weitere Informationen zum Datenschutz bei Netlify finden Sie in der Datenschutzerklärung von Netlify unter: ", link("https://www.netlify.com/privacy/", "https://www.netlify.com/privacy/")],
        ["Informationen zur DSGVO-Konformität und zum Auftragsverarbeitungsvertrag finden Sie unter: ", link("https://www.netlify.com/gdpr-ccpa/", "https://www.netlify.com/gdpr-ccpa/")],
      ],
    },
    {
      heading: "3. Allgemeine Hinweise und Pflichtinformationen",
      blocks: [
        { sub: "Datenschutz" },
        "Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.",
        "Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.",
        "Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.",
        { sub: "Hinweis zur verantwortlichen Stelle" },
        "Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:",
        { lines: ["Brandmaier Wolfgang und Rauscher Sebastian GbR", "Berliner Straße 60", "84478 Waldkraiburg", ...phoneLine, ["E-Mail: ", mailLink]] },
        "Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.",
        { sub: "Speicherdauer" },
        "Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen Daten haben (z. B. steuer- oder handelsrechtliche Aufbewahrungsfristen); im letztgenannten Fall erfolgt die Löschung nach Fortfall dieser Gründe.",
        { sub: "Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website" },
        "Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO, sofern besondere Datenkategorien nach Art. 9 Abs. 1 DSGVO verarbeitet werden. Im Falle einer ausdrücklichen Einwilligung in die Übertragung personenbezogener Daten in Drittstaaten erfolgt die Datenverarbeitung außerdem auf Grundlage von Art. 49 Abs. 1 lit. a DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf Informationen in Ihr Endgerät (z. B. via Device-Fingerprinting) eingewilligt haben, erfolgt die Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TDDDG. Die Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten, sofern diese zur Erfüllung einer rechtlichen Verpflichtung erforderlich sind, auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO. Die Datenverarbeitung kann ferner auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die jeweils im Einzelfall einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser Datenschutzerklärung informiert.",
        { sub: "Datenschutzberatung durch:" },
        { lines: ["HTS Consulting", "Fachabteilung: GUARDIUM® Datenschutz", "z. Hd. Datenschutzbeauftragter", "Inhaber: Holger Schwarzenberger", "Gewerbepark Lindach D5", "84489 Burghausen", "Telefon: +49 8677 908 99 25", "E-Mail: datenschutz@guardium.de"] },
        { sub: "Empfänger von personenbezogenen Daten" },
        "Im Rahmen unserer Geschäftstätigkeit arbeiten wir mit verschiedenen externen Stellen zusammen. Dabei ist teilweise auch eine Übermittlung von personenbezogenen Daten an diese externen Stellen erforderlich. Wir geben personenbezogene Daten nur dann an externe Stellen weiter, wenn dies im Rahmen einer Vertragserfüllung erforderlich ist, wenn wir gesetzlich hierzu verpflichtet sind (z. B. Weitergabe von Daten an Steuerbehörden), wenn wir ein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO an der Weitergabe haben oder wenn eine sonstige Rechtsgrundlage die Datenweitergabe erlaubt. Beim Einsatz von Auftragsverarbeitern geben wir personenbezogene Daten unserer Kunden nur auf Grundlage eines gültigen Vertrags über Auftragsverarbeitung weiter. Im Falle einer gemeinsamen Verarbeitung wird ein Vertrag über gemeinsame Verarbeitung geschlossen.",
        { sub: "Widerruf Ihrer Einwilligung zur Datenverarbeitung" },
        "Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.",
        { sub: "Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)" },
        "WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT, HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE SICH AUS IHRER BESONDEREN SITUATION ERGEBEN, GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN; DIES GILT AUCH FÜR EIN AUF DIESE BESTIMMUNGEN GESTÜTZTES PROFILING. DIE JEWEILIGE RECHTSGRUNDLAGE, AUF DENEN EINE VERARBEITUNG BERUHT, ENTNEHMEN SIE DIESER DATENSCHUTZERKLÄRUNG. WENN SIE WIDERSPRUCH EINLEGEN, WERDEN WIR IHRE BETROFFENEN PERSONENBEZOGENEN DATEN NICHT MEHR VERARBEITEN, ES SEI DENN, WIR KÖNNEN ZWINGENDE SCHUTZWÜRDIGE GRÜNDE FÜR DIE VERARBEITUNG NACHWEISEN, DIE IHRE INTERESSEN, RECHTE UND FREIHEITEN ÜBERWIEGEN ODER DIE VERARBEITUNG DIENT DER GELTENDMACHUNG, AUSÜBUNG ODER VERTEIDIGUNG VON RECHTSANSPRÜCHEN (WIDERSPRUCH NACH ART. 21 ABS. 1 DSGVO).",
        "WERDEN IHRE PERSONENBEZOGENEN DATEN VERARBEITET, UM DIREKTWERBUNG ZU BETREIBEN, SO HABEN SIE DAS RECHT, JEDERZEIT WIDERSPRUCH GEGEN DIE VERARBEITUNG SIE BETREFFENDER PERSONENBEZOGENER DATEN ZUM ZWECKE DERARTIGER WERBUNG EINZULEGEN; DIES GILT AUCH FÜR DAS PROFILING, SOWEIT ES MIT SOLCHER DIREKTWERBUNG IN VERBINDUNG STEHT. WENN SIE WIDERSPRECHEN, WERDEN IHRE PERSONENBEZOGENEN DATEN ANSCHLIESSEND NICHT MEHR ZUM ZWECKE DER DIREKTWERBUNG VERWENDET (WIDERSPRUCH NACH ART. 21 ABS. 2 DSGVO).",
        { sub: "Beschwerderecht bei der zuständigen Aufsichtsbehörde" },
        "Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde, insbesondere in dem Mitgliedstaat ihres gewöhnlichen Aufenthalts, ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes zu. Das Beschwerderecht besteht unbeschadet anderweitiger verwaltungsrechtlicher oder gerichtlicher Rechtsbehelfe.",
        { sub: "Recht auf Datenübertragbarkeit" },
        "Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen. Sofern Sie die direkte Übertragung der Daten an einen anderen Verantwortlichen verlangen, erfolgt dies nur, soweit es technisch machbar ist.",
        { sub: "Auskunft, Berichtigung und Löschung" },
        "Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit an uns wenden.",
        { sub: "Recht auf Einschränkung der Verarbeitung" },
        "Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Hierzu können Sie sich jederzeit an uns wenden. Das Recht auf Einschränkung der Verarbeitung besteht in folgenden Fällen:",
        { list: ["Wenn Sie die Richtigkeit Ihrer bei uns gespeicherten personenbezogenen Daten bestreiten, benötigen wir in der Regel Zeit, um dies zu überprüfen. Für die Dauer der Prüfung haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.", "Wenn die Verarbeitung Ihrer personenbezogenen Daten unrechtmäßig geschah/geschieht, können Sie statt der Löschung die Einschränkung der Datenverarbeitung verlangen.", "Wenn wir Ihre personenbezogenen Daten nicht mehr benötigen, Sie sie jedoch zur Ausübung, Verteidigung oder Geltendmachung von Rechtsansprüchen benötigen, haben Sie das Recht, statt der Löschung die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.", "Wenn Sie einen Widerspruch nach Art. 21 Abs. 1 DSGVO eingelegt haben, muss eine Abwägung zwischen Ihren und unseren Interessen vorgenommen werden. Solange noch nicht feststeht, wessen Interessen überwiegen, haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen."] },
        "Wenn Sie die Verarbeitung Ihrer personenbezogenen Daten eingeschränkt haben, dürfen diese Daten – von ihrer Speicherung abgesehen – nur mit Ihrer Einwilligung oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen oder zum Schutz der Rechte einer anderen natürlichen oder juristischen Person oder aus Gründen eines wichtigen öffentlichen Interesses der Europäischen Union oder eines Mitgliedstaats verarbeitet werden.",
        { sub: "SSL- bzw. TLS-Verschlüsselung" },
        "Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.",
        "Wenn die SSL- bzw. TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen werden.",
        { sub: "Widerspruch gegen Werbe-E-Mails" },
        "Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien wird hiermit widersprochen. Die Betreiber der Seiten behalten sich ausdrücklich rechtliche Schritte im Falle der unverlangten Zusendung von Werbeinformationen, etwa durch Spam-E-Mails, vor.",
      ],
    },
    {
      heading: "4. Datenerfassung auf dieser Website",
      blocks: [
        { sub: "Server-Log-Dateien" },
        "Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind:",
        { list: ["Browsertyp und Browserversion", "verwendetes Betriebssystem", "Referrer URL", "Hostname des zugreifenden Rechners", "Uhrzeit der Serveranfrage", "IP-Adresse"] },
        "Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.",
        "Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Der Websitebetreiber hat ein berechtigtes Interesse an der technisch fehlerfreien Darstellung und der Optimierung seiner Website – hierzu müssen die Server-Log-Files erfasst werden.",
        { sub: "Kontaktformular" },
        "Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.",
        "Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit widerrufbar.",
        "Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihrer Anfrage). Zwingende gesetzliche Bestimmungen – insbesondere Aufbewahrungsfristen – bleiben unberührt.",
        { sub: "Einsatz von KI auf der Website" },
        "Teile der Inhalte dieser Webseite wurden mit Hilfe künstlicher Intelligenz erstellt. Das betrifft vor allem einige Bilder. Sie zeigen den Ablauf der Anpassung und die Einlagen beispielhaft. Alle Inhalte haben wir vor der Veröffentlichung geprüft.",
        "Die Nutzung dieser KI-gestützten Funktionen erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes Interesse daran, moderne Technologien auf unserer Website einzusetzen, um unsere Leistungen und Services zu verbessern und um neue Potenziale aus der Interaktion mit unseren Kunden zu erkennen. Falls eine Einwilligung erforderlich ist, erfolgt die Verarbeitung ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Ihre Einwilligung können Sie jederzeit widerrufen.",
        "Weitere Informationen zur Datenverarbeitung dieses Tools oder Dienstes erhalten Sie an der entsprechenden Stelle in dieser Datenschutzerklärung.",
        { sub: "Anfrage per E-Mail, Telefon oder Telefax" },
        "Wenn Sie uns per E-Mail, Telefon oder Telefax kontaktieren, wird Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.",
        "Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit widerrufbar.",
        "Die von Ihnen an uns per Kontaktanfragen übersandten Daten verbleiben bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihres Anliegens). Zwingende gesetzliche Bestimmungen – insbesondere gesetzliche Aufbewahrungsfristen – bleiben unberührt.",
      ],
    },
    {
      heading: "5. Eigene Dienste",
      blocks: [
        ...formSection,
        { sub: "Gutscheine für Unternehmen (Betriebliche Gesundheitsförderung)" },
        "Wir bieten Unternehmen die Möglichkeit, Gutscheine über physiotherapeutische Untersuchung, ein Paar funktionelle Einlagen (Formthotics), thermische Anpassung sowie Feinjustierung und Nachkontrolle für ihre Mitarbeitenden anzufragen und zu erwerben.",
        { sub: "Art der verarbeiteten Daten im Rahmen von Gutscheinanfragen und -bestellungen" },
        "Wenn Sie über unser Anfrageformular beziehungsweise per E-Mail ein Angebot anfordern oder Gutscheine bestellen, verarbeiten wir die von Ihnen angegebenen Daten, insbesondere:",
        { list: ["Name des Unternehmens", "Name der Ansprechperson", "E-Mail-Adresse", "Telefonnummer (sofern angegeben)", "Inhalt Ihrer Nachricht sowie die gewählte Anzahl der Gutscheine", "Im weiteren Verlauf gegebenenfalls Rechnungs-, Zahlungs- und Vertragsdaten sowie ausgestellte Gutscheincodes."] },
        { sub: "Zwecke und Rechtsgrundlagen der Verarbeitung" },
        "Wir verarbeiten diese Daten zur Erstellung unverbindlicher Angebote, zur Abwicklung von Gutscheinbestellungen, zur Ausstellung und Übermittlung der digitalen Gutscheine (einschließlich individueller Gutscheincodes) sowie zur Rechnungsstellung und Buchhaltung.",
        "Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, soweit sie für die Anbahnung oder Durchführung eines Vertragsverhältnisses (Angebotsanfrage, Kauf und Abwicklung von Gutscheinen) erforderlich ist. Soweit im Rahmen der Kontaktaufnahme und Abstimmung ein berechtigtes Interesse an einer ordnungsgemäßen Kommunikation und Organisation besteht, stützt sich die Verarbeitung ergänzend auf Art. 6 Abs. 1 lit. f DSGVO.",
        { sub: "Einlösung der Gutscheine und Terminvereinbarung durch Mitarbeitende" },
        "Die erworbenen Gutscheine werden als PDF an das bestellende Unternehmen übermittelt und von diesem an die Mitarbeitenden weitergegeben. Wenn Mitarbeitende im Anschluss einen Termin vereinbaren und den Gutschein einlösen, verarbeiten wir die zur Terminvereinbarung, Untersuchung, Anpassung und Nachkontrolle erforderlichen Daten. Soweit hierbei Angaben zu Gesundheit, Beschwerden, Befund, Fußform, Gangbild oder physiotherapeutischen Maßnahmen anfallen, erfolgt die Verarbeitung zweckgebunden zur Durchführung der angefragten Leistung und auf Grundlage der einschlägigen datenschutzrechtlichen Bestimmungen (insbesondere Art. 6 Abs. 1 lit. b und lit. f DSGVO sowie, soweit Gesundheitsdaten betroffen sind, Art. 9 DSGVO).",
        { sub: "Speicherdauer und gesetzliche Aufbewahrungspflichten" },
        "Wir speichern Anfragedaten, die nicht zu einem Vertragsabschluss führen, nur so lange, wie dies für die Bearbeitung der Anfrage und eventuelle Rückfragen erforderlich ist, sofern keine gesetzlichen Pflichten entgegenstehen.",
        "Kommt ein Vertrag zustande, speichern wir vertrags- und abrechnungsrelevante Unterlagen (wie Angebote, Rechnungen und Buchungsbelege) entsprechend den gesetzlichen Aufbewahrungspflichten nach Handels- und Steuerrecht (insbesondere HGB und Abgabenordnung). Gutscheincodes und damit zusammenhängende Abwicklungsdaten werden im Rahmen der Gültigkeit der Gutscheine (drei Jahre ab Ende des Ausstellungsjahres) sowie etwaiger gesetzlicher Nachweis- und Aufbewahrungspflichten verarbeitet.",
        { sub: "Automatisierte Entscheidungsfindung" },
        "Wir verzichten vollständig auf eine automatisierte Entscheidungsfindung oder ein Profiling.",
        { sub: "Änderungen dieser Datenschutzerklärung:" },
        "Wir behalten uns das Recht vor, unsere Datenschutzerklärungen zu ändern, falls dies aufgrund neuer Technologien notwendig sein sollte. Bitte stellen Sie sicher, dass Ihnen die aktuellste Version vorliegt.",
      ],
    },
  ] satisfies LegalSection[],
};
