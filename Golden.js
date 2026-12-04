
document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");

    menuToggle.addEventListener("click", () => {
        navigation.classList.toggle("open");

        const icon = menuToggle.querySelector("i");

        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });

    // CLOSE MOBILE MENU AFTER CLICKING A LINK

    document.querySelectorAll(".nav-link, .nav-quote").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        });

    });

    // HEADER SCROLL EFFECT

    const header = document.getElementById("header");

    window.addEventListener("scroll", () => {

        header.classList.toggle("scrolled", window.scrollY > 50);

    });

    // BACK TO TOP BUTTON

    const backTop = document.getElementById("back-top");

    window.addEventListener("scroll", () => {

        backTop.classList.toggle("visible", window.scrollY > 400);

    });

    backTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // AUTOMATIC FOOTER YEAR

    document.getElementById("year").textContent =
        new Date().getFullYear();

    // PROJECT FILTERING

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            // Remove active state from all buttons

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const category = button.dataset.filter;

            projectCards.forEach(card => {

                const matches =
                    category === "all" ||
                    card.dataset.category === category;

                card.classList.toggle("hidden", !matches);

            });

        });

    });

    // CONTACT FORM

    const quoteForm = document.getElementById("quote-form");
    const formNotice = document.getElementById("form-notice");

    quoteForm.addEventListener("submit", event => {

        event.preventDefault();

        const formData = new FormData(quoteForm);

        const name = formData.get("name").trim();
        const phone = formData.get("phone").trim();
        const email = formData.get("email").trim();
        const service = formData.get("service");
        const location = formData.get("location");
        const budget = formData.get("budget");
        const message = formData.get("message").trim();

        if (!name || !phone || !service || !message) {

            formNotice.textContent =
                "Please complete all required fields.";

            formNotice.style.color = "#c0392b";

            return;
        }

        // Prepare enquiry email

        const subject = encodeURIComponent(
            `Construction Enquiry - ${service}`
        );

        const body = encodeURIComponent(
`NEW PROJECT ENQUIRY

Client Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}

Service Required: ${service}
Project Location: ${location || "Not provided"}
Estimated Budget: ${budget || "Not specified"}

PROJECT DESCRIPTION:
${message}

Sent through the Goden Destiny Construction Company website.`
        );

        // Open the client's email application

        const companyEmail = "info@godendestiny.co.zw";

        const mailto =
            `mailto:${companyEmail}?subject=${subject}&body=${body}`;

        formNotice.textContent =
            "Your email application will open with your enquiry prepared. Please send it to complete your submission.";

        formNotice.style.color = "#267747";

        window.location.href = mailto;

    });

    // ACTIVE NAVIGATION BASED ON SCROLL POSITION

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") ===
                        `#${entry.target.id}`
                    );

                });

            }

        });

    }, {
        rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => observer.observe(section));

});
