/**
 * Cart Manager - Handles fragrance selection and subscription options
 */

class CartManager {
    constructor() {
        this.selectedFragrance = 'original';
        this.selectedPurchase = 'single';
        this.doubleFragrance1 = 'original';
        this.doubleFragrance2 = 'original';
        this.init();
    }

    init() {
        // Single Fragrance selection
        const fragranceOptions = document.querySelectorAll('.fragrance-option');
        fragranceOptions.forEach(option => {
            const input = option.querySelector('input[name="fragrance"]');
            input.addEventListener('change', (e) => {
                // Remove selected class from all
                fragranceOptions.forEach(opt => opt.classList.remove('selected'));
                // Add to current
                option.classList.add('selected');
                this.selectedFragrance = e.target.value;
                this.updateCartLink();
            });
        });

        // Double Fragrance selection 1
        const doubleOptions1 = document.querySelectorAll('input[name="fragrance1"]');
        doubleOptions1.forEach(input => {
            input.addEventListener('change', (e) => {
                const wrapper = input.closest('.fragrance-options-double');
                wrapper.querySelectorAll('.fragrance-option-double').forEach(opt => opt.classList.remove('selected'));
                input.closest('.fragrance-option-double').classList.add('selected');
                
                this.doubleFragrance1 = e.target.value;
                this.updateCartLink();
            });
        });

        // Double Fragrance selection 2
        const doubleOptions2 = document.querySelectorAll('input[name="fragrance2"]');
        doubleOptions2.forEach(input => {
            input.addEventListener('change', (e) => {
                const wrapper = input.closest('.fragrance-options-double');
                wrapper.querySelectorAll('.fragrance-option-double').forEach(opt => opt.classList.remove('selected'));
                input.closest('.fragrance-option-double').classList.add('selected');
                
                this.doubleFragrance2 = e.target.value;
                this.updateCartLink();
            });
        });

        // Subscription selection
        const subscriptionCards = document.querySelectorAll('.subscription-card');
        subscriptionCards.forEach(card => {
            const input = card.querySelector('input[name="purchase"]');
            input.addEventListener('change', (e) => {
                // Toggle collapsed class
                subscriptionCards.forEach(c => c.classList.add('collapsed'));
                card.classList.remove('collapsed');
                
                this.selectedPurchase = e.target.value;
                this.toggleSingleFragranceVisibility();
                this.updateCartLink();
            });
        });

        // Add to cart button
        this.addToCartBtn = document.getElementById('addToCartBtn');
        
        // Initial state
        this.toggleSingleFragranceVisibility();
        this.updateCartLink();
    }

    toggleSingleFragranceVisibility() {
        const singleFragranceSection = document.getElementById('singleFragranceSelection');
        if (singleFragranceSection) {
            if (this.selectedPurchase === 'double') {
                singleFragranceSection.style.display = 'none';
            } else {
                singleFragranceSection.style.display = 'flex';
            }
        }
    }

    updateCartLink() {
        if (!this.addToCartBtn) return;
        
        let cartUrl = '';
        if (this.selectedPurchase === 'double') {
            cartUrl = `/cart?type=double&fragrance1=${this.doubleFragrance1}&fragrance2=${this.doubleFragrance2}`;
        } else {
            cartUrl = `/cart?type=${this.selectedPurchase}&fragrance=${this.selectedFragrance}`;
        }
        
        this.addToCartBtn.onclick = () => {
            console.log('Add to cart:', cartUrl);
            // window.location.href = cartUrl;
            alert(`Added to cart: ${cartUrl}`);
        };
        
        console.log('Cart link updated:', cartUrl);
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    new CartManager();
});
