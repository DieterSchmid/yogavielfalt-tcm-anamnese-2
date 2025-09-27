
# Ernährungsanamnese & Analyse (React + Express) — MNA‑SF, TFEQ‑R18, TCM (5×25, 0–4)

**Komplette App** zur systematischen Ernährungsanamnese und ‑beratung.

## Features
- **Patientendaten** (Vorname, Alter, Geschlecht, Größe, Gewicht, Beruf)
- **MNA‑SF** *(Punkteeingabe; lizenzierten Wortlaut bitte selbst einfügen)*
- **TFEQ‑R18** *(Likert 1–4; lizenzierten Wortlaut bitte selbst einfügen)*
- **TCM Fünf‑Elemente Selbsttest** mit **25 Items je Element** (Likert **0–4**)
- **3‑Tage‑Ernährungsprotokoll**
- **Auswertung/Report** inkl. Empfehlungen (Ernährung, Verhalten, TCM)
- **E‑Mail‑Versand** des Reports via **SMTP/Nodemailer**

> **Urheberrecht:** Original‑Itemtexte von MNA‑SF/TFEQ‑R18 sind **nicht** enthalten. Trage deinen lizenzierten Wortlaut in `src/forms.json` ein **oder** lege offizielle PDFs in `public/forms/` ab.

---

## Schnellstart lokal
```bash
npm install
npm run build
cp .env.example .env           # SMTP & Mail-Adressen eintragen
npm start                      # http://localhost:3000
```

**.env (Beispiel):**
```
PORT=3000
SMTP_HOST=smtp.domain.tld
SMTP_PORT=587
SMTP_USER=login@domain.tld
SMTP_PASS=********
SMTP_SECURE=false              # true für 465, false für 587
MAIL_FROM="Praxis <noreply@domain.tld>"
MAIL_TO=auswertung@domain.tld
```

---

## Replit (empfohlen für schnellen Start)
1. **Import from GitHub** → dieses Repository auswählen.
2. Replit setzt Node automatisch. Falls nötig, liegt `.nvmrc` (Node 20) bei.
3. **Secrets/Env** anlegen (Tools → Secrets):
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE` (`true`/`false`)
   - `MAIL_FROM` (optional), **`MAIL_TO`** (Zieladresse der Auswertung)
4. **Run** klicken. Durch `prestart` wird automatisch `npm run build` ausgeführt, dann startet der Server.
5. App öffnen → ausfüllen → **Auswertung erstellen** → **Ergebnis per E‑Mail (Server)**.

> Wenn Run nichts macht, öffne die Shell und starte:
> ```bash
> npm start
> ```

---

## GitHub: neues Repo
```bash
git init
git branch -M main
git add .
git commit -m "Initial commit: Anamnese-App (TCM 5x25, 0–4)"
git remote add origin https://github.com/<USER>/<REPO>.git
git push -u origin main
```

---

## Verzeichnisstruktur
```
.
├── .github/workflows/ci.yml     # Build bei Push/PR
├── public/forms/README.txt      # PDFs (MNA/TFEQ) optional hier
├── src/
│   ├── App.tsx                  # UI & Logik
│   ├── main.tsx
│   ├── styles.css               # Tailwind
│   ├── forms.json               # Platzhalter für lizenzierten Wortlaut
│   └── tcm.ts                   # 5×25 Items, Scoring, Empfehlungen
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── server.js                    # Express + Nodemailer (E‑Mail)
├── .env.example
├── .gitignore
├── .nvmrc
├── LICENSE
└── README.md
```

---

## Hinweise zu Hosting
- **GitHub Pages** ist *statisch* → kein Mailversand möglich. Für SMTP brauchst du einen **Server** (Replit, Render, Railway, Docker, …).
- **Datenschutz:** Antworten werden **nur lokal** im Browser (`localStorage`) gespeichert; der Server nutzt Daten nur transient zum Versand.

---

## Haftungsausschluss
- Die TCM‑Empfehlungen dienen der Orientierung (Ernährungsberatung) und ersetzen keine medizinische Behandlung/Diagnose.
- Beachte berufsrechtliche Vorgaben in deinem Land.
