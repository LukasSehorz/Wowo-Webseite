# Brandmaier & Rauscher GbR · Einlagen

Marketing-Website (Next.js 16, App Router, Tailwind CSS 4, GSAP, Motion). Drei Seiten (`/`, `/ueber-uns`, `/gutscheine`) plus die rechtlichen Platzhalterseiten `/impressum` und `/datenschutz`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm run start
```

Alle Texte liegen in `src/content/`, alle Kundendaten und Preise in `src/config/`. Gestaltungs-Tokens (Farben, Radien, Schrift, Easing) stehen in `src/app/globals.css`.

## Hosting auf Netlify

Die Seite läuft nicht statisch. Die Bestellanfrage auf `/gutscheine` nutzt eine Server Action, deshalb braucht Netlify den Next.js-Adapter. Der wird beim Build automatisch installiert, es ist nichts zu ergänzen.

### Einmalig einrichten

1. Auf [app.netlify.com](https://app.netlify.com) auf **Add new project → Import an existing project** gehen und GitHub verbinden.
2. Das Repository `LukasSehorz/Wowo-Webseite` auswählen. Branch `main`.
3. Build-Befehl und Verzeichnis erkennt Netlify aus `netlify.toml` (`npm run build`, `.next`). Nichts ändern.
4. Unter **Site configuration → Environment variables** die Variablen aus der Tabelle unten eintragen.
5. **Deploy** starten. Jeder weitere Push auf `main` löst automatisch einen neuen Deploy aus.

### Umgebungsvariablen bei Netlify

| Variable | Wert |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Nur für eine Testkopie. Ohne die Variable gilt `https://br-einlagen.de` |
| `RESEND_API_KEY` | Schlüssel von [resend.com](https://resend.com), damit Bestellanfragen per Mail ankommen |
| `ORDER_TO_EMAIL` | Postfach, das die Anfragen erhält |
| `ORDER_FROM_EMAIL` | Bei Resend verifizierte Absenderadresse |

**Stand 19.10.2026:** Das Formular öffnet das E-Mail-Programm des Besuchers mit einer fertigen Anfrage an `kontakt@br-einlagen.de` (`src/lib/order-mail.ts`), die Variablen unten werden derzeit nicht gebraucht. Für den Umstieg auf Resend im `Configurator` wieder `submitOrder` aus `app/gutscheine/actions.ts` einsetzen, die Erfolgstexte zurückstellen und Resend in der Datenschutzerklärung (`src/content/legal.ts`) ergänzen.

Ohne die Resend-Variablen meldet das Formular auf der Live-Seite einen Fehler und nennt die E-Mail-Adresse. Es kommt also keine Anfrage an. Die Variablen setzen, die Domain br-einlagen.de bei Resend bestätigen (DNS-Einträge bei IONOS) und einmal testen. `ORDER_DEMO=1` nie auf Netlify setzen.

`NEXT_PUBLIC_SITE_URL` wird beim Build eingebacken. Nach einer Änderung dieser Variable muss ein neuer Deploy laufen (**Deploys → Trigger deploy → Clear cache and deploy site**).

### Eigene Domain

Unter **Domain management → Add a domain** die Domain eintragen und die dort angezeigten DNS-Einträge beim Domain-Anbieter hinterlegen. Das HTTPS-Zertifikat stellt Netlify automatisch aus. Danach `NEXT_PUBLIC_SITE_URL` auf die neue Domain ändern und neu deployen.

## Launch-Checkliste

Vor dem Livegang sind diese Punkte offen. Alles, was mit `TODO(client)` markiert ist, rendert bis dahin sichtbar als „Angabe folgt“ oder „Preise in Abstimmung“, damit nichts Erfundenes online geht.

### 1. Umgebungsvariablen

| Variable | Pflicht | Wirkung |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | nein | Canonical-URLs, Sitemap, Open Graph. Ohne sie gilt `https://br-einlagen.de` (`src/config/site.ts`), nur für eine Testkopie setzen |
| `RESEND_API_KEY` | für den Versand | API-Schlüssel von Resend. Fehlt er, meldet das Formular auf der Live-Seite einen Fehler und verweist auf die E-Mail-Adresse. Den Demo-Modus (Anfrage nur im Server-Log, Erfolgsmeldung) gibt es nur in `next dev` oder mit `ORDER_DEMO=1` |
| `ORDER_TO_EMAIL` | für den Versand | Postfach, das die Bestellanfragen erhält |
| `ORDER_FROM_EMAIL` | empfohlen | Absenderadresse, die bei Resend verifiziert ist (sonst `onboarding@resend.dev`) |

Der Demo-Modus schreibt personenbezogene Daten ins Server-Log, deshalb ist er auf der Live-Seite aus. Für den Betrieb müssen die drei Versand-Variablen gesetzt sein. Die Datenschutzerklärung (`src/content/legal.ts`) nennt Resend als Versanddienst. Wer einen anderen Weg wählt, muss sie anpassen.

### 2. Angaben des Kunden (`TODO(client)`)

- `src/config/site.ts`: Anschrift, Telefon, E-Mail, Umsatzsteuer-ID, zuständige Aufsichtsbehörde, endgültige Domain.
- `src/config/vouchers.ts`: Preise je Staffel, Staffelgrenzen, Antwortfrist nach einer Anfrage („zwei Werktagen“). `pricesArePlaceholders` auf `false` setzen, sobald die Preise bestätigt sind.
- `src/content/faq.ts`: drei Antworten mit `TODO(client)`-Kommentar (Ort der Anpassung, Dauer eines Termins, Gültigkeit der Gutscheine).

### 3. Rechtliche Prüfung

- `src/content/legal.ts`: Impressum (§ 5 DDG) und Datenschutzerklärung sind seit 12.10.2026 ausgefüllt (Stand der Recherche und offene Punkte in der Projektakte). Offen sind Telefonnummer, Wirtschafts-Identifikationsnummer und eine anwaltliche Freigabe. Beide Seiten stehen auf `noindex`.
- Formulierungen zu Studien und Wirkung wurden nach dem Heilmittelwerbegesetz gehalten (`_work/COPY.md`). Änderungen an diesen Texten bitte wieder prüfen lassen.

### 4. Echte Fotos

- Porträts der Gründer: `image` in `src/content/founders.ts` auf den Pfad eines 4:5-Fotos (mindestens 1200 × 1500 px) setzen. Die Platzhalterkarten werden dann automatisch ersetzt.
- Die Stockfotos der Zielgruppenkacheln und des Arbeitgeber-Bildes sind lizenziert (`_work/media/CREDITS.md`), können aber durch eigene Aufnahmen ersetzt werden.

### 5. Letzte Kontrolle

- `npm run lint` und `npm run build` ohne Warnungen.
- Bestellanfrage einmal mit echten Versand-Variablen testen (Eingang im Postfach prüfen).
- `/sitemap.xml` und `/robots.txt` mit der echten Domain aufrufen.
