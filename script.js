
// Navigation
function navigateTo(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        }
    });

    window.scrollTo(0, 0);

    const nav = document.getElementById('mainNav');
    if (nav.classList.contains('active')) {
        nav.classList.remove('active');
    }
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function () {
        navigateTo(this.dataset.section);
    });
});

// Mobile Menu Toggle
function toggleMenu() {
    const nav = document.getElementById('mainNav');
    nav.classList.toggle('active');
}

// Emergency Handler
function handleEmergency(type) {
    alert(`🚨 ${type} ALERT ACTIVATED! 🚨\n\n✅ Ambulance Dispatched\n✅ Authorities Notified\n✅ Hospital Alerted\n✅ Family Contacts Informed\n\nHelp is on the way!\nStay calm and safe.`);
}

// Appointment Form
document.getElementById('appointmentForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const successMsg = document.getElementById('successMessage');
    successMsg.classList.add('show');

    setTimeout(() => {
        successMsg.classList.remove('show');
        this.reset();
    }, 3000);
});

// Contact Form
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thank you for your message! We will contact you soon.');
    this.reset();
});

// Set minimum date to today for appointment
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);
