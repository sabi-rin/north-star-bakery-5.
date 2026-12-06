
// Load saved favorites from the browser
let favorites = JSON.parse(localStorage.getItem("bakeryFavorites")) || [];

// Save favorites
function saveFavorites() {
    localStorage.setItem("bakeryFavorites", JSON.stringify(favorites));
}

// Display saved favorites
function displayFavorites() {
    const favoritesList = document.getElementById("favorites-list");

    if (!favoritesList) {
        return;
    }

    if (favorites.length === 0) {
        favoritesList.textContent = "You have not saved any favorites yet.";
    } else {
        favoritesList.textContent = "Your favorites: " + favorites.join(", ");
    }
}

// Update favorite button text
function updateButtons() {
    const buttons = document.querySelectorAll(".favorite-button");

    buttons.forEach(button => {
        const category = button.getAttribute("data-favorite");

        if (favorites.includes(category)) {
            button.textContent = "Remove from Favorites";
        } else {
            button.textContent = "Save to Favorites";
        }
    });
}

// Add or remove a favorite
function toggleFavorite(category) {
    if (favorites.includes(category)) {
        favorites = favorites.filter(item => item !== category);
    } else {
        favorites.push(category);
    }

    saveFavorites();
    displayFavorites();
    updateButtons();
}

// Set up favorite buttons
function setupFavorites() {
    const buttons = document.querySelectorAll(".favorite-button");

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            const category = button.getAttribute("data-favorite");
            toggleFavorite(category);
        });
    });

    displayFavorites();
    updateButtons();
}

// Set up contact form
function setupContactForm() {
    const form = document.getElementById("contact-form");

    if (!form) {
        return;
    }

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");

    // Load previously saved contact information
    const savedContact = JSON.parse(localStorage.getItem("bakeryContact")) || {};

    nameInput.value = savedContact.name || "";
    emailInput.value = savedContact.email || "";

    // Save contact information as the user types
    function saveContactInfo() {
        const contactInfo = {
            name: nameInput.value,
            email: emailInput.value
        };

        localStorage.setItem("bakeryContact", JSON.stringify(contactInfo));
    }

    nameInput.addEventListener("input", saveContactInfo);
    emailInput.addEventListener("input", saveContactInfo);

    // Check the form before allowing submission
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;

        nameError.textContent = "";
        emailError.textContent = "";

        if (nameInput.value.trim().length < 2) {
            nameError.textContent = "Please enter a name with at least 2 characters.";
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        // Check the other required fields
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        alert("Thank you! Your request is ready to be sent.");
    });
}

// Start the features
setupFavorites();
setupContactForm();
