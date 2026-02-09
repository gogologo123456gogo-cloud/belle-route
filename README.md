# BELLE ROUTE — Travel Landing Page

A responsive, single-page website for a travel agency. The page highlights services, popular tours (with a slider), and includes a request form that opens the user's mail client with the typed text.

## Overview
This project is a static landing page designed for a travel brand. It is built with semantic HTML, custom CSS, and a small amount of vanilla JavaScript for interactions. Content is in Russian and the layout is fully responsive.

## Features
- Hero section with primary CTA
- Services list with card-like items
- Popular tours slider (Swiper)
- Request form that opens an email draft (mailto)
- Responsive navigation and mobile menu
- Footer with contact details and social links

## Page Sections
- Header / Hero: brand, phone, CTA
- Services: grid list of offerings
- Tours: Swiper slider with images and descriptions
- Request: user input form
- Footer: logo, navigation, email/telegram, address, phone

## Interactions & Behavior
- Mobile menu: toggles open/close with a backdrop, closes on backdrop click or `Escape` key.
- Slider: Swiper initialized with breakpoints for 1–3 slides per view.
- Request form: opens the default mail client in a new window and pre-fills the email body with the input text. The recipient is taken from the footer `mailto:` link and the subject defaults to "Запрос с сайта".

## Tech Stack
- HTML5
- CSS3 (custom properties, responsive grid/flex)
- Vanilla JavaScript
- Swiper (CDN)
- Google Fonts (Montserrat, Roboto)

## Project Structure
- `index.html` — main page markup
- `css/reset.css` — reset styles
- `css/style.css` — layout and visual styles
- `js/main.js` — mobile menu, slider setup, request form mailto logic
- `images/` — assets and icons

## Customization
- Update text content directly in `index.html`.
- Swap images in `images/` and adjust image filenames in the HTML.
- Update the footer email link (`mailto:`) to change where the request form sends the draft.
- Tweak colors and common values in `:root` inside `css/style.css`.
- Adjust breakpoints in `css/style.css` and Swiper settings in `js/main.js`.

## Notes
- The request form does not send email automatically; it only opens a draft via `mailto:`.
- The slider and fonts rely on CDN resources. For offline use, download and bundle them locally.

## Browser Support
- Designed for modern evergreen browsers (Chrome, Edge, Firefox, Safari).
- If JavaScript is disabled, the mobile menu and slider will not function.

## Known Limitations
- No backend or form validation is included.
- The request input has no explicit label; consider adding one for accessibility.
- Content is static; no CMS or data source is connected.

## Possible Improvements
- Add form validation and a real submission endpoint.
- Improve accessibility (labels, focus states, ARIA for the mobile menu).
- Add lazy-loading for images.
- Create a build step (minify CSS/JS, optimize images).


