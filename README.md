# BELLE ROUTE — Travel Landing Page

A responsive, single-page website for a travel agency. The page highlights services, popular tours (with a slider), and includes a request form that opens the user's mail client with the typed text.

## Features
- Hero section with CTA
- Services list
- Popular tours slider (Swiper)
- Request form that opens an email draft
- Responsive navigation and mobile menu
- Footer with contact details

## Tech Stack
- HTML5
- CSS3 (custom properties, responsive layout)
- Vanilla JavaScript
- Swiper (via CDN)
- Google Fonts (Montserrat, Roboto)


## Project Structure
- `index.html` — main page markup
- `css/reset.css` — reset styles
- `css/style.css` — layout and visual styles
- `js/main.js` — mobile menu, slider setup, request form mailto logic
- `images/` — assets and icons

## Customization
- Update contact email in the footer mail link in `index.html`.
- The request form uses the footer `mailto:` link to build the email draft. Logic lives in `js/main.js`.
- Colors and repeated values are defined in `:root` inside `css/style.css`.

## Notes
- The request form opens a new email draft using `mailto:` and pre-fills the email body with the input text.
- The slider is powered by Swiper via CDN.
