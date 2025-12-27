/**
 * Gallery Manager - Updated for Figma design
 */

class GalleryManager {
    constructor() {
        this.images = [
            'resources/view1.jpg',
            'resources/view2.jpg',
            'resources/view3.jpg',
            'resources/view4.jpg'
        ];
        this.currentIndex = 0;
        this.init();
    }

    init() {
        // Get DOM elements
        this.mainImage = document.getElementById('mainImage');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.dots = document.querySelectorAll('.dot');
        this.thumbnails = document.querySelectorAll('.thumbnail');

        if (!this.mainImage) return;

        // Event listeners
        this.prevBtn?.addEventListener('click', () => this.prevImage());
        this.nextBtn?.addEventListener('click', () => this.nextImage());

        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.showImage(index));
        });

        this.thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => this.showImage(index));
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevImage();
            if (e.key === 'ArrowRight') this.nextImage();
        });
    }

    showImage(index) {
        this.currentIndex = index;

        // Update main image with fade effect
        this.mainImage.style.opacity = '0';
        setTimeout(() => {
            this.mainImage.src = this.images[this.currentIndex];
            this.mainImage.style.opacity = '1';
        }, 150);

        // Update dots
        this.dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === this.currentIndex);
        });

        // Update thumbnails
        this.thumbnails.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === this.currentIndex);
        });
    }

    nextImage() {
        const nextIndex = (this.currentIndex + 1) % this.images.length;
        this.showImage(nextIndex);
    }

    prevImage() {
        const prevIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.showImage(prevIndex);
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    new GalleryManager();
});
