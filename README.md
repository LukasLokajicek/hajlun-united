# Hajlun united – web

React + Vite + Tailwind CSS.

    npm install
    npm run dev      # vývoj na http://localhost:5173
    npm run build    # hotový web ve složce dist/

- **Texty, kontakty a fotky:** `src/content.ts`
- **Barvy a písma:** `src/index.css` (blok `@theme`)
- **Formulář:** bez nastavení otevře návštěvníkovi předvyplněný e-mail. Pro přímé odesílání
  vytvořte `.env` s `VITE_FORM_ENDPOINT=https://…` (PHP skript nebo služba, která přijme POST
  s `multipart/form-data`). Tím se zapne i pole pro přílohu.
- **Zveřejnění náhledu:** `npm run deploy` sestaví web a nahraje ho do větve `gh-pages`.
- **Před ostrým spuštěním** smažte v `index.html` řádek `noindex`.
