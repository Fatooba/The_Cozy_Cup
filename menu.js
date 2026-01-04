
const filterBtns = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");
const menuSections = document.querySelectorAll(".menu-section");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.getAttribute("data-category");

        // Show/Hide items
        menuItems.forEach(item => {
            if (category === "all" || item.getAttribute("data-category") === category) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });

        // Show/Hide headings
        menuSections.forEach(section => {
            if (category === "all" || section.getAttribute("data-category") === category) {
                section.style.display = "block";
            } else {
                section.style.display = "none";
            }
        });
    });
});

