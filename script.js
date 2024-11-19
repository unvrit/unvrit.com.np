document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for navigation
    const navLinks = document.querySelectorAll("nav ul li a");
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href").substring(1);
            document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
        });
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.querySelector("nav ul");
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });
});





//this section for about pages 

// Interactive Background Effect for About Us Section
const aboutImage = document.querySelector(".about-image");

if (aboutImage) {
    aboutImage.addEventListener("mousemove", (e) => {
        const { offsetX, offsetY, target } = e;
        const width = target.offsetWidth;
        const height = target.offsetHeight;
        const moveX = (offsetX / width) * 10 - 5;
        const moveY = (offsetY / height) * 10 - 5;

        aboutImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    aboutImage.addEventListener("mouseleave", () => {
        aboutImage.style.transform = "translate(0px, 0px)";
    });
}








//this is for js course section 
// Job-Ready Courses Data
const coursesData = [
    {
        title: "Full Stack Development",
        duration: "6 Months",
        description: "Covers frontend and backend development with HTML, CSS, JavaScript, React, and Node.js.",
        content: [
            "HTML & CSS Basics",
            "JavaScript Mastery",
            "React & Node.js",
            "Database Management",
            "Project Deployment"
        ]
    },
    {
        title: "UI/UX Design",
        duration: "4 Months",
        description: "Learn user-centered design with Figma, Adobe XD, and web accessibility standards.",
        content: [
            "User Research",
            "Wireframing & Prototyping",
            "Visual Design",
            "User Testing",
            "Portfolio Creation"
        ]
    },
    {
        title: "Digital Marketing",
        duration: "3 Months",
        description: "Master social media marketing, SEO, content creation, and Google Analytics.",
        content: [
            "SEO Fundamentals",
            "Social Media Strategy",
            "Content Marketing",
            "Google Analytics",
            "Ad Campaign Management"
        ]
    },
    // Add more course objects as needed
];

// Dynamically create course cards
const courseContainer = document.querySelector(".course-container");

coursesData.forEach(course => {
    const courseCard = document.createElement("div");
    courseCard.classList.add("course-card");

    // Front of the card
    const front = document.createElement("div");
    front.classList.add("course-front");
    front.innerHTML = `<h3>${course.title}</h3><p>Duration: ${course.duration}</p>`;

    // Back of the card
    const back = document.createElement("div");
    back.classList.add("course-back");
    back.innerHTML = `<h3>${course.title}</h3><p>${course.description}</p>`;

    const ul = document.createElement("ul");
    course.content.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });
    back.appendChild(ul);

    // Append front and back to card, and card to container
    courseCard.appendChild(front);
    courseCard.appendChild(back);
    courseContainer.appendChild(courseCard);
});





//this is why choose us section js
// Scroll-triggered animations for Why Choose Us section
document.addEventListener("DOMContentLoaded", () => {
    const reasonsContainer = document.querySelectorAll(".reason-card");

    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Add initial animation classes to each reason card
    reasonsContainer.forEach(card => card.classList.add("fade-in"));

    // Check visibility of each reason card on scroll
    function checkCardsInView() {
        reasonsContainer.forEach(card => {
            if (isInViewport(card)) {
                card.classList.add("visible");
            }
        });
    }

    // Trigger function on scroll and load
    window.addEventListener("scroll", checkCardsInView);
    window.addEventListener("load", checkCardsInView);
});








//great testimonial pages
document.addEventListener('DOMContentLoaded', () => {
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial');

    function showNextTestimonial() {
        testimonials[currentTestimonial].classList.remove('active');
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        testimonials[currentTestimonial].classList.add('active');
    }

    setInterval(showNextTestimonial, 5000); // Change testimonial every 5 seconds
});










//it is contact us pages section 
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (name && email && message) {
            alert(`Thank you, ${name}! Your message has been sent.`);
            contactForm.reset();
        } else {
            alert('Please fill out all fields before submitting.');
        }
    });
});











//it is responsive footer pages 
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.querySelector('.newsletter-form input').value;

    // Simple validation for email format
    if (validateEmail(email)) {
        alert('Thank you for subscribing!');
        document.querySelector('.newsletter-form input').value = ''; // Clear the input
    } else {
        alert('Please enter a valid email address!');
    }
});

function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
}




