const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const popup = document.getElementById('form-popup');
const popupTitle = document.getElementById('popup-title');
const popupText = document.getElementById('popup-text');

function showPopup(title, text) {
    popupTitle.textContent = title;
    popupText.textContent = text;
    popup.showModal();
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
        const res = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form)
        });
        const data = await res.json();

        if (data.success) {
            showPopup('Message sent!', "Thanks for reaching out. I'll get back to you soon.");
            form.reset();
        } else {
            showPopup('Something went wrong', data.message || 'Please try again.');
        }
    } catch {
        showPopup('Network error', 'Please check your connection and try again.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit';
    }
});

document.getElementById('popup-close').addEventListener('click', () => popup.close());
// Close when clicking outside the box
popup.addEventListener('click', (e) => {
    if (e.target === popup) popup.close();
});