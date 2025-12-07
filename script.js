// ടെസ്റ്റിംഗ് കോഡ്
function addToCart() {
    alert("ബട്ടൺ വർക്ക് ആകുന്നുണ്ട്! 🍔");
}
// --- 1. വരിയബിളുകൾ സെറ്റ് ചെയ്യുന്നു ---
let cart = []; // ബർഗറുകൾ സൂക്ഷിക്കാനുള്ള കാർട്ട്
let totalBill = 0; // ആകെ തുക

// HTML-ൽ നിന്ന് ബട്ടണുകളും ഐക്കണുകളും തിരഞ്ഞെടുക്കുന്നു
const addButtons = document.querySelectorAll('.add-btn');
const cartCount = document.getElementById('cart-count');
const cartIcon = document.querySelector('.cart-box');

// --- 2. 'Add to Cart' ബട്ടൺ വർക്ക് ചെയ്യിക്കുന്നു ---
// പഴയ HTML-ൽ ഉള്ള onclick പ്രശ്നം ഒഴിവാക്കാൻ നമ്മൾ നേരിട്ട് ബട്ടണുകളെ നിയന്ത്രിക്കുന്നു
addButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        
        // ക്ലിക്ക് ചെയ്ത ബട്ടന്റെ തൊട്ടു മുകളിലുള്ള കാർഡ് (Card) കണ്ടുപിടിക്കുന്നു
        let card = event.target.closest('.card');
        
        // ആ കാർഡിൽ നിന്ന് പേരും വിലയും എടുക്കുന്നു
        let name = card.querySelector('h3').innerText;
        let priceText = card.querySelector('.price').innerText;
        let price = parseInt(priceText.replace('₹', '')); // '₹' മാറ്റി നമ്പർ മാത്രം എടുക്കുന്നു

        // കാർട്ടിലേക്ക് ആഡ് ചെയ്യുന്ന ഫംഗ്ഷൻ വിളിക്കുന്നു
        addItem(name, price);
    });
});

// --- 3. കാർട്ടിലേക്ക് സാധനം ചേർക്കാനുള്ള ഫംഗ്ഷൻ ---
function addItem(name, price) {
    // കാർട്ട് ലിസ്റ്റിലേക്ക് സാധനം പുഷ് ചെയ്യുന്നു
    cart.push({ name, price });
    
    // ടോട്ടൽ ബിൽ കൂട്ടുന്നു
    totalBill = totalBill + price;

    // മുകളിലെ ചുവന്ന വട്ടം (Badge) അപ്ഡേറ്റ് ചെയ്യുന്നു
    cartCount.innerText = cart.length;

    // യൂസറിന് ഒരു മെസ്സേജ് നൽകുന്നു
    alert(`${name} added to cart! Total: ₹${totalBill} 🍔`);
}

// --- 4. HTML-ൽ ഉള്ള പഴയ function error വരാതിരിക്കാൻ ഒരു ഡമ്മി ---
// (ഇത് വെറുതെ ഒരു സുരക്ഷയ്ക്ക് വേണ്ടിയാണ്)
function addToCart() {
    // ഇതിൽ ഒന്നും ചെയ്യേണ്ട, മുകളിലെ code കാര്യങ്ങൾ നോക്കിക്കോളും
}

// --- 5. WhatsApp ഓർഡർ അയക്കാനുള്ള ഫംഗ്ഷൻ ---
cartIcon.addEventListener('click', () => {
    
    // കാർട്ട് കാലിയാണെങ്കിൽ മെസ്സേജ് കാണിക്കുക
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some burgers first. 😋");
        return;
    }

    // ഓർഡർ ലിസ്റ്റ് ഉണ്ടാക്കുന്നു (Message Creation)
    let message = "Hello Burger Bite! I would like to order:\n\n"; // \n എന്നാൽ പുതിയ വരി
    
    // ഓരോ സാധനവും എടുത്ത് മെസ്സേജിൽ ചേർക്കുന്നു
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} - ₹${item.price}\n`;
    });

    message += `\n-------------------\n`;
    message += `Total Bill: *₹${totalBill}*`;
    message += `\n-------------------`;
    message += `\nPlease deliver to my address.`;

    // --- പ്രധാനം: ഫോൺ നമ്പർ ഇവിടെ മാറ്റുക ---
    let phoneNumber = "919876543210"; // നജീമിന്റെയോ ഹിഷാമിന്റെയോ നമ്പർ (രാജ്യ കോഡ് 91 ചേർക്കണം)

    // WhatsApp ലിങ്ക് ഉണ്ടാക്കുന്നു
    let whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // WhatsApp തുറക്കുന്നു
    window.open(whatsappUrl, '_blank');
});

