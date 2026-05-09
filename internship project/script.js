// 🌙 DARK MODE TOGGLE
const toggle = document.createElement("button");
toggle.innerText = "🌙";
toggle.style.position = "fixed";
toggle.style.top = "20px";
toggle.style.right = "20px";
toggle.style.padding = "10px";
toggle.style.cursor = "pointer";

document.body.appendChild(toggle);

toggle.onclick = () => {
    document.body.classList.toggle("dark");
};

// 🎯 SMOOTH SCROLL
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ✨ SCROLL ANIMATION
const elements = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});

// INITIAL STYLE FOR ANIMATION
elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "0.6s";
});

// 📩 CONTACT FORM (BASIC VALIDATION)
const btn = document.querySelector("#contact button");

if (btn) {
    btn.addEventListener("click", () => {
        const inputs = document.querySelectorAll("#contact input, #contact textarea");

        let valid = true;

        inputs.forEach(input => {
            if (input.value.trim() === "") {
                valid = false;
            }
        });

        if (!valid) {
            alert("Please fill all fields!");
        } else {
            alert("Message sent successfully!");
        }
    });
}