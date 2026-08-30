# Stanvic Concepts — Portfolio Website

A modern, responsive single-page portfolio for **Stanvic Concepts**, a website consultancy specializing in websites, SaaS platforms, school systems, training bootcamps, and digital products.

## Features

- **Modern Design** — Clean, professional UI with indigo/violet gradient accents
- **Fully Responsive** — Mobile-first layout powered by Bootstrap 5
- **Smooth Animations** — AOS (Animate On Scroll) for elegant entrance effects
- **Sections**
  - Navbar (sticky + mobile toggle)
  - Hero with CTA and floating service cards
  - Services (6 core offerings)
  - Portfolio (6 project cards)
  - About (approach + differentiators)
  - Contact (form with validation + business details)
  - Footer
- **Form Validation** — HTML5 + Bootstrap validation for name, email, and message
- **Accessibility** — Semantic HTML, alt-ready structure, focus states
- **Performance** — CDN assets, minimal custom JS, no build step required

## Tech Stack

| Technology       | Purpose                     |
|------------------|-----------------------------|
| HTML5            | Semantic structure          |
| Bootstrap 5.3    | Responsive grid & components|
| AOS 2.3          | Scroll animations           |
| Bootstrap Icons  | Iconography                 |
| Google Fonts     | Poppins typeface            |
| Custom CSS/JS    | Branding & interactions     |

## Business Info (pre-filled)

- **Company**: Stanvic Concepts
- **Email**: stanvicbest@gmail.com
- **Phone / WhatsApp**: +234 704 118 4519
- **Location**: Suleja, Abuja, Nigeria

## How to Run

No build tools required.

### Option 1 — Open directly
Double-click `index.html` or open it in any modern browser.

### Option 2 — Local server (recommended)
```bash
# From the project folder
npx serve .
# or
python3 -m http.server 8000
```
Then visit `http://localhost:8000` (or the port shown).

## File Structure

```
stanvic-concepts/
├── index.html      # Main page
├── styles.css      # Custom styles
├── script.js       # Navbar, AOS, form handling
└── README.md       # This file
```

## Customization Tips

1. **Colors** — Edit the CSS variables in `:root` inside `styles.css`.
2. **Portfolio** — Replace the gradient placeholders with real project screenshots (add `<img>` inside `.portfolio-img`).
3. **Form** — Point the form to Formspree, Netlify Forms, or your backend by changing the `action`/`method` and removing the simulated submit in `script.js`.
4. **Stats** — Update the numbers in the Hero section to match real metrics.

## Contact

For questions or to hire Stanvic Concepts:

- Email: [stanvicbest@gmail.com](mailto:stanvicbest@gmail.com)
- WhatsApp: [+234 704 118 4519](https://wa.me/2347041184519)
- Location: Suleja, Abuja

---

Built with care for Stanvic Concepts.
