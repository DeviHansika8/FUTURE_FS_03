// Scroll to Products section
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Add to Cart simulation
function addToCart(productName) {
    alert(`${productName} added to your cart!`);
}

// Contact form simulation
function sendMessage() {
    const name = document.querySelector('.contact input[type="text"]').value;
    const email = document.querySelector('.contact input[type="email"]').value;
    const message = document.querySelector('.contact textarea').value;

    if(name && email && message){
        alert(`Thank you, ${name}! Your message has been sent.`);
    } else {
        alert("Please fill all fields before sending!");
    }
}
