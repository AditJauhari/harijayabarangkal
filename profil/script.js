// Modal Image Gallery
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const captionText = document.getElementById('caption');
const closeBtn = document.getElementsByClassName('close')[0];

document.querySelectorAll('.gallery-image').forEach(item => {
    item.addEventListener('click', (e) => {
        modal.style.display = 'block';
        modalImg.src = e.target.src;
        captionText.innerHTML = e.target.alt;
    });
});

closeBtn.onclick = function() {
    modal.style.display = 'none';
};

// Form validation and submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name === '' || email === '' || message === '') {
        alert('Please fill in all fields');
    } else {
        alert(`Thank you, ${name}! Your message has been sent.`);
        // Clear the form
        this.reset();
    }
});
