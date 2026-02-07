// Theme changer
const themeToggle = document.getElementById("theme-toggle")
themeToggle.addEventListener("click", function (e) {
    e.preventDefault()
    // Toggle the class on the actual body element
    document.body.classList.toggle("dark-theme")
    if (document.body.classList.contains("dark-theme")) {
        themeToggle.textContent = "Light Mode"
    }
    else {
        themeToggle.textContent = "Dark Mode"
    }
})
// Scroll-to-Top
const scrollToTop = document.getElementById("scrollTopBtn")

window.addEventListener("scroll", function () {
    if (this.document.documentElement.scrollTop > 300) {
        scrollToTop.style.display = "block"
    }
    else {
        scrollToTop.style.display = "none"
    }
})
scrollToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})

//  Form Validation & Local Storage Memory
// Har input ke liye alag key use karein
const userName = document.getElementById("name")
const userEmail = document.getElementById("email")
const userMessage = document.getElementById("message")
// Har input ke liye alag key use karein
userName.addEventListener("input", function () {
    localStorage.setItem("portfolio-name", userName.value);
});

userEmail.addEventListener("input", function () {
    localStorage.setItem("portfolio-email", userEmail.value);
});

userMessage.addEventListener("input", function () {
    localStorage.setItem("portfolio-message", userMessage.value);
});
window.addEventListener("DOMContentLoaded", function () {
    // Har key ko alag se check karein aur fill karein
    if (localStorage.getItem("portfolio-name")) {
        userName.value = localStorage.getItem("portfolio-name");
    }
    if (localStorage.getItem("portfolio-email")) {
        userEmail.value = localStorage.getItem("portfolio-email");
    }
    if (localStorage.getItem("portfolio-message")) {
        userMessage.value = localStorage.getItem("portfolio-message");
    }
});
// Success Feedback
const form = document.getElementById("contact-form")
const submitBtn = document.getElementById("btn")
form.addEventListener("submit", function (e) {
    e.preventDefault()
    submitBtn.textContent = "Sending..."
    submitBtn.disabled= true

    setTimeout(()=>{
        form.reset();
        localStorage.removeItem("portfolio-name")
        localStorage.removeItem("portfolio-email")
        localStorage.removeItem("portfolio-message")

        submitBtn.textContent = "Message Sent! ✅"

        setTimeout(()=>{
            submitBtn.textContent = "Send Message"
            submitBtn.disabled = false
        },3000)
    },2000)
})