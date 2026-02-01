# 🍽️ Savory Bites - Restaurant Website

A modern, fully responsive restaurant and food ordering website built with HTML, CSS, and JavaScript.

## 📋 Features

### Core Pages
- **Home Page** - Hero section, offers, popular dishes, testimonials
- **Menu Page** - Complete menu with categories and filters
- **Cart Page** - Shopping cart with quantity management
- **Checkout Page** - Order form with delivery details
- **Confirmation Page** - Order confirmation with tracking
- **About Page** - Restaurant story and team
- **Contact Page** - Contact form and information

### Key Functionality
✅ Fully responsive design (mobile, tablet, desktop)
✅ Interactive shopping cart with local storage
✅ Add/remove items and quantity controls
✅ Category filtering (Starters, Main Course, Desserts, Drinks)
✅ Vegetarian filter option
✅ Real-time cart count updates
✅ Order confirmation system
✅ Contact form
✅ Smooth animations and transitions
✅ Mobile-friendly navigation

## 🚀 Getting Started

### Installation
1. Download all files to a folder
2. Open `index.html` in your web browser
3. No server required - runs directly in browser!

### File Structure
```
restaurant-website/
├── index.html          # Homepage
├── menu.html           # Menu page
├── cart.html           # Shopping cart
├── checkout.html       # Checkout form
├── confirmation.html   # Order confirmation
├── about.html          # About us page
├── contact.html        # Contact page
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎨 Design Features

- **Color Scheme**: Warm orange/red palette (food-friendly)
- **Typography**: Clean, modern sans-serif fonts
- **Images**: High-quality food photography from Unsplash
- **Layout**: Card-based, grid system
- **Animations**: Smooth hover effects and transitions

## 🛠️ Customization

### Change Restaurant Name
Edit the logo text in the navigation across all HTML files:
```html
<h1>🍽️ Your Restaurant Name</h1>
```

### Update Menu Items
Edit the `menuData` object in `script.js`:
```javascript
const menuData = {
    starters: [...],
    mainCourse: [...],
    // Add your items here
}
```

### Modify Colors
Update CSS variables in `styles.css`:
```css
:root {
    --primary-color: #ff6b35;
    --secondary-color: #f7931e;
    /* Change these colors */
}
```

### Change Images
Replace image URLs in:
- `index.html` - Hero background
- `script.js` - Menu item images

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 💡 Features to Add (Optional)

- Backend integration (Node.js/PHP)
- Payment gateway integration
- User authentication/login
- Order tracking system
- Admin dashboard
- Database for menu items
- Email notifications
- Google Maps integration
- Reviews/ratings system

## 📧 Support

For questions or issues, please contact:
- Email: info@savorybites.com
- Phone: +1 (555) 123-4567

## 📄 License

Free to use for personal and commercial projects.

## 🎯 Use Cases

Perfect for:
- Restaurant websites
- Food delivery services
- Catering businesses
- College/portfolio projects
- Client websites
- Learning web development

## 🔧 Technical Details

- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Animations
- **JavaScript** - ES6+, LocalStorage API
- **No frameworks** - Pure vanilla code
- **No build tools** - Ready to deploy

---

Made with ❤️ for food lovers everywhere!
