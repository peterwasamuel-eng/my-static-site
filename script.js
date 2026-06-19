document.addEventListener('DOMContentLoaded', () => {
    // Intercept form submissions to confirm the visual feedback mechanism works
    const handleFormFeedback = (formId, successMessage) => {
        const formElement = document.getElementById(formId);
        if (formElement) {
            formElement.addEventListener('submit', (e) => {
                // If you haven't linked a real Formspree ID, this prevents a page reload error
                if (formElement.getAttribute('action').includes('YOUR_FORMSPREE_ENDPOINT_HERE')) {
                    e.preventDefault();
                    alert(successMessage);
                    formElement.reset();
                }
            });
        }
    };

    handleFormFeedback('register-form', 'Success! You have officially joined the Travis in the Wild Club.');
    handleFormFeedback('contact-form', 'Thank you! Your message has been routed to Travis. Expect a reply shortly.');
});
