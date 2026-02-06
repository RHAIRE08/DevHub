
// ================================================
// HAMBURGER MENU
// ================================================

// Select the HTML elements
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

// Add Event Listener (Click)
hamburger.addEventListener("click", () => {

    // Toggle the "active" class on both the hamburger (for animation) and the menu (for slide)
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    
});

// Close menu when a link is clicked (UX Best Practice)
document.querySelectorAll(".nav-links li a").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// ================================================
// SCROLL ANIMATIONS
// ================================================

// Setup the Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // console.log(entry) // Debugging: See what the browser sees
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            // Optional: Remove class to re-animate when scrolling up?
            // entry.target.classList.remove('show'); 
        }
    });
});

// Select all elements with the 'hidden' class
const hiddenElements = document.querySelectorAll('.hidden');

// Tell the observer to watch them
hiddenElements.forEach((el) => observer.observe(el));