
// ============================================
// BANDARBAN GYM & SPORTS ZONE
// MAIN JAVASCRIPT
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // 1. STICKY HEADER
    // ========================================

    const header = document.getElementById("header");

    if (header) {
        const updateHeader = () => {
            header.classList.toggle("scrolled", window.scrollY > 30);
        };

        updateHeader();
        window.addEventListener("scroll", updateHeader, { passive: true });
    }


    // ========================================
    // 2. MOBILE NAVIGATION
    // ========================================

    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("navLinks");

    if (toggle && nav) {

        const closeMenu = () => {
            nav.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Open menu");
            toggle.textContent = "☰";
        };

        toggle.addEventListener("click", () => {

            const open = nav.classList.toggle("open");

            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute(
                "aria-label",
                open ? "Close menu" : "Open menu"
            );

            toggle.textContent = open ? "×" : "☰";

        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });

    }


    // ========================================
    // 3. SCROLL REVEAL ANIMATION
    // ========================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // ========================================
    // 4. AUTOMATIC FOOTER YEAR
    // ========================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ========================================
    // 5. GALLERY LIGHTBOX
    // ========================================

    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");

    if (lightbox && lbImg && lightboxClose) {

        document.querySelectorAll(".gallery-item img").forEach(img => {

            img.addEventListener("click", () => {

                lbImg.src = img.dataset.full || img.src;
                lbImg.alt = img.alt;

                lightbox.classList.add("open");

            });

        });

        const closeLightbox = () => {

            lightbox.classList.remove("open");
            lbImg.src = "";

        };

        lightboxClose.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                lightbox.classList.contains("open")
            ) {
                closeLightbox();
            }

        });

    }


    // ========================================
    // 6. CONTACT FORM NOTIFICATION
    // ========================================

    const toast = document.getElementById("toast");
    const previewForm = document.getElementById("previewForm");

    if (previewForm && toast) {

        previewForm.addEventListener("submit", event => {

            event.preventDefault();

            toast.classList.add("show");

            setTimeout(() => {
                toast.classList.remove("show");
            }, 3200);

        });

    }


    // ========================================
    // 7. INTERACTIVE DIET CHART GENERATOR
    // ========================================

    const dietForm = document.getElementById("dietGeneratorForm");
    const dietResult = document.getElementById("dietResult");

    const dietSummary = document.getElementById("dietSummary");
    const dietMealPlan = document.getElementById("dietMealPlan");

    if (dietForm && dietResult && dietSummary && dietMealPlan) {

        const mealTemplates = {

            vegetarian: [

                {
                    name: "BREAKFAST",
                    food: "Oats with milk, banana and a handful of nuts."
                },

                {
                    name: "MID-MORNING",
                    food: "Seasonal fruit and plain yogurt."
                },

                {
                    name: "LUNCH",
                    food: "Rice or roti, dal, mixed vegetables and salad."
                },

                {
                    name: "AFTERNOON",
                    food: "Roasted chickpeas or nuts with fruit."
                },

                {
                    name: "EVENING",
                    food: "Milk or yogurt with a light snack."
                },

                {
                    name: "DINNER",
                    food: "Roti or rice, dal, vegetables and salad."
                }

            ],

            nonvegetarian: [

                {
                    name: "BREAKFAST",
                    food: "Boiled eggs, whole-wheat roti and a banana."
                },

                {
                    name: "MID-MORNING",
                    food: "Seasonal fruit and plain yogurt."
                },

                {
                    name: "LUNCH",
                    food: "Rice, fish or chicken, vegetables and salad."
                },

                {
                    name: "AFTERNOON",
                    food: "Roasted chickpeas, nuts or a boiled egg."
                },

                {
                    name: "EVENING",
                    food: "Milk or yogurt with a light snack."
                },

                {
                    name: "DINNER",
                    food: "Roti or rice, fish or chicken and vegetables."
                }

            ]

        };


        const goalDescriptions = {

            "weight-loss":
                "General balanced eating suggestions to support a weight-management goal.",

            "muscle-gain":
                "General meal suggestions featuring protein-containing foods and balanced energy sources.",

            "maintenance":
                "Balanced meal suggestions to support a consistent eating routine.",

            "fitness":
                "Balanced food choices to complement an active lifestyle."

        };


        dietForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!dietForm.reportValidity()) return;


            // GET USER INFORMATION

            const goal = document.getElementById("dietGoal").value;

            const age = document.getElementById("dietAge").value;

            const weight = document.getElementById("dietWeight").value;

            const height = document.getElementById("dietHeight").value;

            const gender = document.getElementById("dietGender").value;

            const activity = document.getElementById("dietActivity").value;

            const preference = document.getElementById("dietPreference").value;

            const mealCount = Number(
                document.getElementById("dietMeals").value
            );

            const restrictions =
                document.getElementById("dietRestrictions").value.trim();

            const notes =
                document.getElementById("dietNotes").value.trim();


            // SELECT MEAL TEMPLATE

            const mealType =
                preference === "vegetarian"
                    ? "vegetarian"
                    : "nonvegetarian";

            const meals = mealTemplates[mealType].slice(0, mealCount);


            // RESET OLD RESULTS

            dietSummary.replaceChildren();
            dietMealPlan.replaceChildren();


            // ====================================
            // PROFILE SUMMARY
            // ====================================

            const profile = document.createElement("div");

            profile.className = "diet-profile";

            const profileTitle = document.createElement("h4");

            profileTitle.textContent = "YOUR FITNESS PROFILE";

            profile.appendChild(profileTitle);


            const profileDetails = [
                ["Fitness Goal", goal.replace("-", " ")],
                ["Age", age + " years"],
                ["Weight", weight + " kg"],
                ["Height", height + " cm"],
                ["Gender", gender],
                ["Activity Level", activity],
                ["Meals Per Day", mealCount]
            ];


            profileDetails.forEach(([label, value]) => {

                const item = document.createElement("p");

                const strong = document.createElement("strong");

                strong.textContent = label + ": ";

                item.appendChild(strong);

                item.appendChild(document.createTextNode(value));

                profile.appendChild(item);

            });


            const goalNote = document.createElement("p");

            goalNote.textContent = goalDescriptions[goal];

            profile.appendChild(goalNote);


            if (restrictions) {

                const restrictionNote = document.createElement("p");

                restrictionNote.textContent =
                    "Food allergies / restrictions to review: " + restrictions;

                profile.appendChild(restrictionNote);

            }


            if (notes) {

                const additionalNote = document.createElement("p");

                additionalNote.textContent =
                    "Additional information: " + notes;

                profile.appendChild(additionalNote);

            }


            dietSummary.appendChild(profile);


            // ====================================
            // MEAL PLAN
            // ====================================

            const mealHeading = document.createElement("h4");

            mealHeading.textContent = "YOUR DAILY MEAL SUGGESTIONS";

            dietMealPlan.appendChild(mealHeading);


            meals.forEach(meal => {

                const card = document.createElement("div");

                card.className = "diet-meal-card";

                const heading = document.createElement("h4");

                heading.textContent = meal.name;

                const description = document.createElement("p");

                description.textContent = meal.food;

                card.appendChild(heading);

                card.appendChild(description);

                dietMealPlan.appendChild(card);

            });


            // ====================================
            // SHOW RESULT
            // ====================================

            dietResult.hidden = false;

            dietResult.classList.add("visible");

            dietResult.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });


        // ====================================
        // 8. PRINT DIET CHART
        // ====================================

        const printButton = document.getElementById("printDietChart");

        if (printButton) {

            printButton.addEventListener("click", () => {

                if (!dietResult.hidden) {
                    window.print();
                }

            });

        }

    }


    // ========================================
    // JAVASCRIPT INITIALIZED
    // ========================================

    console.log("Bandarban Gym & Sports Zone: JavaScript initialized.");

});
