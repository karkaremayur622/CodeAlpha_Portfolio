# Mayur Karkare — Personal Portfolio

A clean, responsive personal portfolio website built using **plain HTML5, CSS3, and Vanilla JavaScript** (no frameworks or external libraries).

## About

- **Name:** Mayur Karkare
- **Role:** Frontend Developer (React.js)
- **Location:** Roha, Maharashtra
- **GitHub:** [https://github.com/karkaremayur622](https://github.com/karkaremayur622)

## Features

- **Responsive Design:** Adapts cleanly across mobile, tablet, and desktop screens.
- **Sticky Navbar:** Smooth scrolling to sections with automatic active-link highlighting as you scroll.
- **Mobile Hamburger Menu:** Collapsible navigation drawer for smaller viewports with keyboard (`Escape`) and outside-click support.
- **Dark / Light Mode Toggle:** Switches between light and dark color palettes and remembers your preference in `localStorage`.
- **Scroll-Reveal Animations & Hover Effects:** Smooth card/button transitions and `IntersectionObserver` reveal animations (with `prefers-reduced-motion` support).
- **Projects Showcase:** Cards for *React Movie App* and *E-commerce Website* with tech badges and placeholder `GitHub` / `Live Demo` buttons (`#`).
- **Contact Form with Validation:** Client-side validation for name, email, and message with inline error messages and a confirmation banner.

## Project Structure

```text
.
├── index.html   # Semantic HTML5 structure (Home, About, Skills, Projects, Contact)
├── style.css    # Responsive styles, CSS variables for light/dark themes, animations
├── script.js    # Theme toggle, mobile menu, active nav highlight, scroll reveal, form validation
└── README.md    # Project documentation
```

## How to Run

No build tools or package installations are required.

1. Keep all four files (`index.html`, `style.css`, `script.js`, `README.md`) in the same folder.
2. Double-click `index.html` to open it directly in any modern web browser (Chrome, Edge, Firefox, Safari).
3. *(Optional)* If you use VS Code, right-click `index.html` and select **Open with Live Server** for automatic reloads while editing.

## Customization Tips

- **Resume Link:** Replace `href="#"` on the **Download Resume** button in `index.html` with the path to your PDF (e.g., `href="./Mayur-Karkare-Resume.pdf" download`).
- **Project Links & LinkedIn:** Replace the `#` placeholder links in the **Projects** and **Contact** sections of `index.html` with your live URLs.
