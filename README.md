# BITZZ Media: agency website

One-page website for **BITZZ Media**, a digital growth & commerce agency from Gujarat, India.
Plain HTML, CSS and JavaScript: no build step, nothing to install.

## View it

- Open `index.html` in any browser, **or**
- Run the tiny local server: `node serve.js`, then visit http://localhost:5173

## Sources

- **Brand Playbook v1.0:** logo, colours, type, patterns and the website mock-up
- **Eagle Sign & CNC proposal v2:** services, process, packages, team, terms and the featured client

## Brand rules applied (from the playbook)

| Item | Value |
|------|-------|
| Vermilion (accent, 10%) | `#E5431C` |
| Launch Ink (dark, 30%) | `#121318` |
| Signal Mist (light, 60%) | `#EEEFF1` |
| Display type | Montserrat Black (900) |
| Text type | Lato Regular / Bold |
| Buttons on Vermilion | Ink text (4.55:1); white text only at large sizes |
| Patterns | Supergraphic B (hero, contact), mark grid (principles), launch lines (client card) |

## Page sections

Hero · Services (3 pillars) · Principles · Process (5 steps) · Packages (W1, M1, M2, M3, F1/F2) ·
Current work (Eagle Sign & CNC) · Measuring success · Team · FAQ · Contact form

## Before going live

- The contact form opens WhatsApp (+91 79903 78401) with the enquiry pre-filled; the visitor presses Send. Connect it to email or a CRM later if you want leads stored automatically.
- LinkedIn and YouTube icons were removed until real pages exist; the Instagram handle `bitzzmedia` comes from the playbook mock-up.
- Prices on the site (W1 ₹25,000 · M1 ₹25,000/mo · M2 ₹7,000/mo · M3 ₹5,000/mo · bundle ₹37,000/mo · F1 from ₹45,000) come from the Eagle Sign & CNC proposal; update them in the Packages section of `index.html` if your rates change.

## Tests

Run `node serve.js`, then open http://localhost:5173/tests/site.test.html. It loads the real page and checks links, the mobile menu, package buttons, form validation, WhatsApp hand-off and mobile/tablet overflow.
