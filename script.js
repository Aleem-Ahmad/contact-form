document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    
    // Regular expression patterns for validation
    const regexPatterns = {
        name: /^[a-zA-Z\s]+$/, // Allows letters and spaces
        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // Standard email pattern
        message: /^[\s\S]{10,250}$/ // Allows any character, length 10 to 250
    };

    // Error message elements
    const errorMessages = {
        name: document.getElementById('name-error'),
        email: document.getElementById('email-error'),
        message: document.getElementById('message-error')
    };

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        let isFormValid = true;

        // --- Name validation ---
        const nameInput = document.getElementById('name');
        if (!nameInput.value.trim() || !regexPatterns.name.test(nameInput.value)) {
            errorMessages.name.textContent = 'Please enter a valid name (letters and spaces only).';
            errorMessages.name.style.display = 'block';
            nameInput.classList.add('invalid');
            isFormValid = false;
        } else {
            errorMessages.name.textContent = '';
            errorMessages.name.style.display = 'none';
            nameInput.classList.remove('invalid');
        }

        // --- Email validation ---
        const emailInput = document.getElementById('gmail');
        if (!emailInput.value.trim() || !regexPatterns.email.test(emailInput.value)) {
            errorMessages.email.textContent = 'Please enter a valid email address.';
            errorMessages.email.style.display = 'block';
            emailInput.classList.add('invalid');
            isFormValid = false;
        } else {
            errorMessages.email.textContent = '';
            errorMessages.email.style.display = 'none';
            emailInput.classList.remove('invalid');
        }
        
        // --- Message validation ---
        const messageInput = document.getElementById('msg');
        if (!messageInput.value.trim() || !regexPatterns.message.test(messageInput.value)) {
            errorMessages.message.textContent = 'Your message must be between 10 and 250 characters.';
            errorMessages.message.style.display = 'block';
            messageInput.classList.add('invalid');
            isFormValid = false;
        } else {
            errorMessages.message.textContent = '';
            errorMessages.message.style.display = 'none';
            messageInput.classList.remove('invalid');
        }

        // If all fields are valid, submit the form
        if (isFormValid) {
            alert('Form submitted successfully!');
            form.submit(); // Submit the form programmatically
        }
    });
});
