# Rahat | Disaster Relief Management System

Course: CS-181L Application of ICT Lab, Air University Islamabad (BSCS, Semester 1)
Project: Multi-Page Website for a Business or Organization
Client idea: **NGO / Charity** (a disaster relief organisation called "Rahat")

## Group members

| Name | Reg. No. |
|------|----------|
| Sufyan Rashad Khokhar |2602954| 
| Rameez Yaseen |2603014|
| Shahzadi Wafa |2605285|
| Haleema Zafar |2605376|


## How to run

Double-click `index.html`. No installation or server is needed. An internet connection is needed for Bootstrap, Bootstrap Icons, Google Fonts and the map.

## Pages

| File | What it is |
|------|------------|
| `index.html` | Home: carousel, greeting, 3 cards, steps, facts, call to action |
| `about.html` | About: story, mission / vision / values, team |
| `services.html` | Services: 6 service cards, price table, pledge calculator, FAQ |
| `contact.html` | Contact: validated form, address, hours, Google Map |
| `request.html` | Extra page: relief request form with validation |

## Where each manual requirement is met

| Requirement | Where |
|-------------|-------|
| Semantic tags | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer` on every page |
| DOCTYPE, lang, charset, viewport, title | top of every HTML file |
| One `h1` per page, alt text | every page |
| Table and list | `services.html` (tables, `ul`/`ol` in other pages) |
| Same navbar, current page highlighted | Bootstrap `active` class on each page |
| One external CSS, no inline styles | `css/style.css`, no `style=` or `<style>` anywhere |
| Class and id selectors, box model | `css/style.css` |
| Colour scheme and Google Font | CSS variables, Poppins |
| Animation / transition / hover / media query | `@keyframes fadeUp`, `.card-hover`, `.btn-amber:hover`, `@media (max-width: 576px)` |
| Bootstrap CSS and JS on every page | CDN links in `<head>` and before `</body>` |
| Grid | `container`, `row`, `col-md-*`, `col-lg-*` |
| 5+ Bootstrap components | navbar with collapse, carousel, cards, buttons, forms, tables, accordion, alerts, badges, icons |
| Contact validation (name, email, message of 10+ characters) | `setupContactForm()` in `js/script.js`, errors shown on the page |
| `event.preventDefault()`, success message | same function |
| 2+ interactive features | greeting by time, current year, dark / light mode, back to top, live character counter, pledge calculator |
| Functions, variables, if/else, `addEventListener` | `js/script.js` |

## JavaScript

Everything is in one file, `js/script.js`, written as small functions with comments: current year, greeting by time of day, dark / light mode, back to top button, pledge calculator, contact form validation with character counter, and request form validation.

