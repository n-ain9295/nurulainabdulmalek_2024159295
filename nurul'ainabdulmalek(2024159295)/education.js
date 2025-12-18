const buttons = document.querySelectorAll(".edu-btn");
const contents = document.querySelectorAll(".edu-content");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        contents.forEach(c => c.classList.remove("show"));
        buttons.forEach(b => b.classList.remove("active"));
        document.getElementById(btn.dataset.target).classList.add("show");
        btn.classList.add("active");
    });
});

// Set default (first button)
buttons[0].click();
