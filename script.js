// Accordion System for Cat Archive //

document.addEventListener("DOMContentLoaded", function() {

    const accordionHeaders = document.querySelectorAll(".accordion-header");

    accordionHeaders.forEach(header => {

        header.addEventListener("click", function() {

            const currentItem = this.parentElement;
            const currentContent = currentItem.querySelector(".accordion-content");

            const isActive = currentItem.classList.contains("active");

            
            document.querySelectorAll(".accordion-item").forEach(item => {
                item.classList.remove("active");
                const content = item.querySelector(".accordion-content");
                content.style.maxHeight = null;
            });

            
            if (!isActive) {
                currentItem.classList.add("active");
                currentContent.style.maxHeight = currentContent.scrollHeight + "px";
            }

        });

    });

});
const titles = document.querySelectorAll(".service-title-box");

titles.forEach(title => {
    title.addEventListener("click", () => {

        const content = title.parentElement.querySelector(".service-content-box");

        if(content.style.display === "block"){
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }

    });
});

