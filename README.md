# TravelGo — Travel Website
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-2ea44f?style=for-the-badge&logo=github)](https://eeekkku.github.io/travelgo-website/)


A responsive, five-page travel agency website created as an academic frontend project. It showcases travel destinations and tour packages with a consistent interface and client-side interactions.

## Features

- Home, Destinations, Tours, About and Contact pages
- Responsive navigation, cards and layouts with Bootstrap
- Destination and tour listings
- Contact form with browser-based validation and a demo confirmation
- Expandable content, staggered card animations and smooth anchor scrolling using jQuery

## Tech stack

HTML5 · CSS3 · JavaScript · Bootstrap 5.3.3 · jQuery 3.7.1 · Google Fonts

## Run locally

From the repository root, start a static server:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. Internet access is needed for CDN-hosted libraries and fonts. VS Code Live Server is an alternative.

## Structure

```text
travelgo-website/
├── index.html
├── destinations.html
├── tours.html
├── about.html
├── contact.html
├── css/style.css
├── js/script.js
└── images/
```

## Limitations

This is a static educational demo. The contact form does not send email or store submissions on a server. Tour listings are illustrative; there is no live booking or payment service.

## Manual checks

- Navigate between all five pages and test the mobile menu.
- Submit empty and valid contact forms; check validation and confirmation.
- Test the About page's expandable content and page animations.

## Project status

Academic frontend project. Before public distribution, verify the usage rights and attribution requirements of the included images.

## Screenshots

### Home Page
![Home Page](screenshots/homepage.png)

### Destinations
![Destinations](screenshots/destinations.png)

### Tours
![Tours](screenshots/tours.png)

### Contact Page
![Contact Page](screenshots/contactpage.png)