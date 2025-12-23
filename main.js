const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));


// Hero Slider Logic
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}

setInterval(nextSlide, 5000); // Change slide every 5 seconds

// Back to Top Button Logic
const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

backToTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Booking Modal Logic
const modal = document.getElementById("bookingModal");
const closeBtn = document.querySelector(".close-modal");
const bookBtns = document.querySelectorAll(".btn-book-now, .hero .btn-primary");

function openModal(e) {
    e.preventDefault();
    modal.classList.add("show");
    // Close mobile menu if open
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}

function closeModal() {
    modal.classList.remove("show");
}

bookBtns.forEach(btn => {
    if(btn) btn.addEventListener("click", openModal);
});

if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
}

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) {
        closeModal();
    }
});

// Room Details Modal Logic
const roomDetailsModal = document.getElementById("roomDetailsModal");
const roomDetailBtns = document.querySelectorAll(".btn-room");
const closeRoomDetailBtns = document.querySelectorAll(".close-room-details, .close-room-details-btn");
const roomBookBtn = document.getElementById("room-detail-book-btn");

// Room Data
const roomData = {
    deluxe: {
        title: "Deluxe Room",
        price: "$250",
        description: "A perfect blend of comfort and elegance, featuring a plush king-size bed and stunning city views. Enjoy a spacious layout designed for relaxation after a day of exploring.",
        occupancy: "2 Adults, 1 Child",
        amenities: ["King-size Bed", "Ensuite Bathroom", "Free Wi-Fi", "Smart TV", "Mini Bar", "City View"],
        images: [
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop"
        ]
    },
    executive: {
        title: "Executive Suite",
        price: "$450",
        description: "Experience premium living with a spacious lounge area, private balcony, and luxury amenities. Perfect for business travelers or couples seeking extra space.",
        occupancy: "2 Adults",
        amenities: ["Balcony", "Lounge Area", "Rain Shower", "Work Desk", "Coffee Machine", "Ocean View"],
        images: [
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=2070&auto=format&fit=crop"
        ]
    },
    family: {
        title: "Family Suite",
        price: "$600",
        description: "Designed for families, offering two bedrooms, a kitchenette, and ample space for relaxation. Create lasting memories in this home away from home.",
        occupancy: "4 Adults, 2 Children",
        amenities: ["2 Bedrooms", "Kitchenette", "Air Conditioning", "Dining Area", "Washer/Dryer", "Garden View"],
        images: [
            "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop"
        ]
    }
};

let currentRoomSlide = 0;

function openRoomDetails(e) {
    e.preventDefault();
    const roomId = this.getAttribute("data-id");
    const data = roomData[roomId];

    if (data) {
        document.getElementById("room-detail-title").textContent = data.title;
        document.getElementById("room-detail-price").innerHTML = `${data.price} <span class="per-night">/ night</span>`;
        document.getElementById("room-detail-desc").textContent = data.description;
        document.getElementById("room-detail-occupancy").textContent = data.occupancy;

        // Populate Amenities
        const amenitiesList = document.getElementById("room-detail-amenities");
        amenitiesList.innerHTML = "";
        data.amenities.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            amenitiesList.appendChild(li);
        });

        // Populate Slider
        const slidesContainer = document.getElementById("room-detail-slides");
        slidesContainer.innerHTML = "";
        data.images.forEach(imgSrc => {
            const img = document.createElement("img");
            img.src = imgSrc;
            img.classList.add("room-slide-img");
            slidesContainer.appendChild(img);
        });

        currentRoomSlide = 0;
        updateRoomSlider();
        roomDetailsModal.classList.add("show");
    }
}

function updateRoomSlider() {
    const slidesContainer = document.getElementById("room-detail-slides");
    slidesContainer.style.transform = `translateX(-${currentRoomSlide * 100}%)`;
}

document.querySelector(".room-next").addEventListener("click", () => {
    const totalSlides = document.querySelectorAll(".room-slide-img").length;
    currentRoomSlide = (currentRoomSlide + 1) % totalSlides;
    updateRoomSlider();
});

document.querySelector(".room-prev").addEventListener("click", () => {
    const totalSlides = document.querySelectorAll(".room-slide-img").length;
    currentRoomSlide = (currentRoomSlide - 1 + totalSlides) % totalSlides;
    updateRoomSlider();
});

roomDetailBtns.forEach(btn => btn.addEventListener("click", openRoomDetails));

closeRoomDetailBtns.forEach(btn => btn.addEventListener("click", () => {
    roomDetailsModal.classList.remove("show");
}));

roomBookBtn.addEventListener("click", () => {
    roomDetailsModal.classList.remove("show");
    modal.classList.add("show"); // Open the main booking modal
});

// Update window click to close both modals
window.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
    if (e.target === roomDetailsModal) roomDetailsModal.classList.remove("show");
});

// Update Escape key to close both modals
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (modal.classList.contains("show")) closeModal();
        if (roomDetailsModal.classList.contains("show")) roomDetailsModal.classList.remove("show");
    }
});