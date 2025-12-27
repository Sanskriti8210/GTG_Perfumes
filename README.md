# GTG Perfumes - E-commerce Website

A modern, responsive e-commerce website for GTG Perfumes featuring premium fragrance products with subscription options and detailed product comparisons.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Product Gallery**: Interactive image gallery with thumbnail navigation
- **Fragrance Selection**: Choose from Original, Lily, and Rose fragrances
- **Subscription Options**: Single and double subscription plans with detailed pricing
- **Comparison Table**: Side-by-side comparison of GTG with other perfume brands
- **Smooth Animations**: Interactive elements with smooth transitions
- **Modern UI/UX**: Clean, modern design following Figma specifications

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styling with CSS variables and Flexbox/Grid layouts
- **JavaScript**: Vanilla JavaScript for interactivity
- **Google Fonts**: Inter and Oxanium font families
- **Netlify**: Hosting and deployment

## 📁 Project Structure

```
figma_clone/
├── css/
│   ├── figma-styles.css    # Main stylesheet (Figma design implementation)
│   ├── main.css             # Additional main styles
│   ├── reset.css            # CSS reset
│   ├── responsive.css       # Responsive breakpoints
│   └── variables.css       # CSS variables
├── js/
│   ├── accordion.js        # Accordion functionality
│   ├── animations.js       # Animation effects
│   ├── cart.js             # Shopping cart logic
│   ├── gallery.js          # Image gallery functionality
│   └── menu.js             # Mobile menu toggle
├── resources/
│   ├── GTG_Perfume.png     # Main product images
│   ├── GTG.jpg             # GTG brand image
│   ├── lily.png            # Lily fragrance image
│   ├── rose.png            # Rose fragrance image
│   ├── original,lily,rose.png
│   ├── hero_back.png       # Hero section background
│   ├── Collection_showcase.jpg
│   └── view1-4.jpg        # Comparison table images
├── index.html              # Main HTML file
├── netlify.toml            # Netlify configuration
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.)
- Git (for version control)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd figma_clone
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Access the site**
   - Navigate to `http://localhost:8000` in your browser

## 📦 Deployment

### Deploy to Netlify

This project is configured for easy deployment on Netlify:

1. **Push to Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

2. **Deploy on Netlify**
   - Go to [Netlify](https://www.netlify.com/)
   - Sign in with your Git provider
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - Netlify will automatically detect the `netlify.toml` configuration
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - Go to Site settings → Domain management
   - Add your custom domain
   - Follow Netlify's DNS configuration instructions

## 🎨 Design Specifications

- **Primary Colors**: 
  - Dark Green: `#032E15`
  - Mid Green: `#016630`
  - Light Green: `#00C950`
  - Accent: `#DEA453`

- **Typography**:
  - Primary Font: Inter
  - Display Font: Oxanium

- **Breakpoints**:
  - Mobile: 768px
  - Tablet: 1024px
  - Desktop: 1456px

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Customization

### Changing Colors

Edit CSS variables in `css/figma-styles.css`:
```css
:root {
    --color-primary-dark: #032E15;
    --color-primary-mid: #016630;
    --color-primary-light: #00C950;
    /* ... */
}
```

### Adding New Products

1. Add product images to `resources/` folder
2. Update HTML in `index.html` with new product cards
3. Update JavaScript in `js/cart.js` if needed

## 📝 Features Breakdown

### Hero Section
- Gradient background with hero image
- Statistics display (10x potency, 9 ingredients)
- Call-to-action button

### Product Section
- Image gallery with navigation
- Product details and ratings
- Fragrance selection (Original, Lily, Rose)
- Subscription options (Single, Double, One-time)

### Comparison Table
- Side-by-side brand comparison
- Visual indicators (checkmarks, X marks)
- Responsive horizontal scrolling

### Footer
- Navigation links
- Social media links
- Newsletter subscription

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is created for educational/demonstration purposes.

## 👤 Author

GTG Perfumes Website

## 🙏 Acknowledgments

- Design based on Figma specifications
- Fonts provided by Google Fonts
- Icons and images from project resources

---

**Note**: Make sure all image paths in `index.html` are correct relative to your deployment structure. For Netlify, paths should work as-is since the root directory is the publish directory.

