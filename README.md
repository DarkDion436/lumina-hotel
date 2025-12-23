# Lumina Grand Hotel Website

A modern, responsive, and elegant landing page website designed for a luxury hotel. This project showcases premium hospitality through a clean UI, interactive elements, and a sophisticated design system.

## 🌟 Features

*   **Responsive Design:** Fully responsive layout that adapts seamlessly to desktop, tablet, and mobile devices.
*   **Hero Section:** Full-screen background image slider with a welcoming headline and call-to-action buttons.
*   **Navigation:** Fixed top navigation bar with smooth scrolling anchor links and a mobile-friendly hamburger menu.
*   **Rooms & Suites:** Grid-based showcase of room types with a "View Details" modal popup featuring an image gallery and amenities list.
*   **Amenities:** Interactive grid displaying hotel facilities with background images and hover effects.
*   **Dining Page:** Dedicated page featuring the restaurant and bar, complete with a sample menu preview.
*   **Gallery:** Masonry-style image gallery showcasing the hotel's interior and exterior.
*   **Booking System:** "Book Now" modal popup with a form for selecting dates, guests, and room type.
*   **Contact Section:** Integrated contact form and Google Maps embed.
*   **Interactivity:** Smooth scrolling, back-to-top button, and refined hover animations.

## 📂 Project Structure

```text
├── index.html      # Main landing page
├── dining.html     # Dining and menu page
├── gallery.html    # Full photo gallery page
├── style.css       # Global styles and responsive design
├── main.js         # JavaScript for sliders, modals, and navigation
└── images/         # Image assets (referenced in HTML/CSS)
```

## 🛠️ Technologies Used

*   **HTML5:** Semantic markup for structure.
*   **CSS3:** Flexbox, CSS Grid, CSS Variables, and Media Queries for styling and layout.
*   **JavaScript (ES6+):** Vanilla JavaScript for DOM manipulation, event handling, sliders, and modal logic.
*   **Font Awesome:** For UI icons (social media, amenities, navigation).
*   **Google Fonts:** Typography using 'Playfair Display' (Serif) for headings and 'Lato' (Sans-serif) for body text.

## 🚀 How to Run

1.  Clone or download the repository.
2.  Ensure you have an internet connection (for loading Google Fonts and Font Awesome CDN).
3.  Open `index.html` in your preferred web browser.

## 🎨 Customization

*   **Colors:** The color palette is defined in the `:root` variables in `style.css`. You can easily change the primary gold accent (`--primary-gold`) or text colors there.
*   **Images:** Replace the image URLs in the HTML files or CSS (`background-image`) with your own assets.
*   **Room Data:** Room details for the modal are stored in the `roomData` object in `main.js`. You can edit the titles, prices, descriptions, and images there.

## 🧩 Key Components

### Modals
*   **Booking Modal:** Triggered by "Book Now" buttons.
*   **Room Details Modal:** Triggered by "View Details" on room cards. Populates content dynamically via JavaScript.

### Sliders
*   **Hero Slider:** Auto-playing background slider in the hero section.
*   **Room Image Slider:** Manual navigation slider inside the Room Details modal.

## 📄 License

This project is open source and available for personal and commercial use.

---

*Designed with elegance and comfort in mind.*