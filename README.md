# REST Countries API with Color Theme Switching

A frontend web application that fetches data from the REST Countries API to display comprehensive information about countries worldwide. This project features high-performance UI components, advanced caching, fluid responsive layouts, and a persistent dark mode toggle.

## Core Features

- **Dynamic Data Fetching:** Integrates with the REST Countries API to pull down-to-date information for all nations.
- **Advanced Searching & Filtering:** Users can seamlessly search for specific countries or filter them dynamically by continent.
- **Border Country Navigation:** The details page displays neighboring border countries as interactive buttons, utilizing custom data-attributes and event delegation to load new country details without full-page reloads.
- **Persistent Dark Mode:** A complete alternate color palette mapped across layouts, preserving user preference instantly via HTML5 LocalStorage.
- **Robust Event Handling:** Utilizes high-performance Event Delegation on parent containers to manage clicks securely, eliminating DOM timing bugs and null pointer reference errors.
- **Optimized Assets:** Implements controlled aspect-ratio imaging using CSS object-fit rules to prevent layout shifts.

## Technologies Used

- **HTML5:** Semantic architecture.
- **CSS3:** Native styling with modern layouts (CSS Grid & Flexbox) along with adaptive Media Queries for standard device breakpoints.
- **Modern JavaScript (ES6+):** Vanilla script driving asynchronous fetch requests, array operations (.map, .find, .forEach), dataset management, and structural Event Delegation.

## Architecture & Logic Highlights

### 1. Unified Event Delegation
Instead of attaching performance-heavy event listeners to single dynamically generated buttons, a centralized container listener traps bubble-up clicks, extracts customized dataset parameters, and triggers downstream render sequences cleanly.

### 2. State Retention
Color mode selections are immediately baked into local storage. When pages reload or history caches activate, scripts evaluate the state and deploy correct themes synchronously.

## Live Demo

*Deployed and hosted via Vercel:* https://salmaabdelrhmanmostafamahmoud.github.io/REST-Countries-API/