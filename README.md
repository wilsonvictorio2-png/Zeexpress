# Zeexpress - Professional Dispatch & Logistics Website

## Overview

Zeexpress is a modern, responsive website for a dispatch and logistics company operating in Nigeria. The website showcases services, provides real-time quote calculations, and offers a seamless user experience across all devices.

## Features

### 🚀 Core Features
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Service Showcase**: Comprehensive display of dispatch and logistics services
- **Real-time Quote Calculator**: Customers can get instant quotes based on:
  - Service type (Same-day, Next-day, Standard)
  - Package weight
  - Package type (Documents, Electronics, Fragile items, etc.)
  - Pickup and delivery locations
- **Detailed Pricing**: Transparent rate structure with weight and package type surcharges
- **Company Information**: About page with mission, values, and customer testimonials
- **Contact Forms**: Easy communication channels for customers
- **SEO Optimized**: Includes robots.txt and sitemap.xml

### 💎 Design Features
- Modern, professional color scheme (Primary: #FF6B35, Secondary: #004E89)
- Smooth animations and transitions
- Interactive elements with hover effects
- Mobile-first responsive approach
- Accessibility-friendly design

### 🛠️ Technical Features
- Vanilla JavaScript (No framework dependencies)
- CSS Grid and Flexbox layouts
- Intersection Observer for scroll animations
- Form validation
- Mobile menu with hamburger toggle
- Smooth scrolling navigation

## Project Structure

```
zeexpress-website/
├── index.html              # Home page
├── rates.html              # Pricing and rates page
├── about.html              # Company information page
├── css/
│   ├── style.css          # Main styles
│   ├── animations.css     # Animation keyframes and classes
│   └── responsive.css     # Mobile and tablet styles
├── js/
│   ├── main.js            # Navigation and main functionality
│   ├── quote.js           # Quote calculator logic
│   └── animations.js      # Animation initialization
├── images/                # Image assets
├── robots.txt             # SEO robots configuration
├── sitemap.xml            # XML sitemap for search engines
└── README.md              # This file
```

## Color Palette

- **Primary Color**: #FF6B35 (Orange)
- **Secondary Color**: #004E89 (Dark Blue)
- **Accent Color**: #1B998B (Teal)
- **Light Background**: #F7F7F7
- **Dark Text**: #1A1A1A
- **Light Text**: #666666

## Pricing Structure

### Service Types
- **Same-Day Delivery**: ₦2,500 base + ₦50/km
- **Next-Day Delivery**: ₦3,500 base + ₦30/km
- **Standard Delivery**: ₦2,000 base + ₦20/km

### Weight Surcharges
- 0-2 kg: No charge
- 2-5 kg: +₦500
- 5-10 kg: +₦1,000
- 10-20 kg: +₦2,000
- 20+ kg: Custom quote

### Package Type Surcharges
- Documents & General Goods: No charge
- Fragile Items: +₦1,500
- Electronics: +₦2,000
- Perishables: +₦3,000

## Getting Started

### Prerequisites
- A modern web browser
- Text editor or IDE
- (Optional) Node.js for local development server

### Local Development

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Edit files in your preferred text editor
4. Changes will reflect when you refresh the browser

### Using a Local Server

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js (http-server):**
```bash
npx http-server
```

Then visit: `http://localhost:8000`

## Customization

### Update Company Information
1. **Navigation**: Edit `.nav-brand h1` in HTML files
2. **Contact Details**: Update footer contact section
3. **Rates**: Modify pricing in `js/quote.js` (pricingConfig object)
4. **Services**: Edit service cards in HTML pages

### Modify Colors
Update CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #FF6B35;      /* Orange */
    --secondary-color: #004E89;    /* Dark Blue */
    --accent-color: #1B998B;       /* Teal */
    /* ... other colors ... */
}
```

### Add Images
1. Place images in the `images/` folder
2. Update `src` attributes in HTML files
3. For lazy loading, use `data-src` attribute instead of `src`

## Features in Detail

### Quote Calculator
- Real-time calculation based on service type and distance
- Weight-based surcharges
- Package type classification
- Tax calculation (7.5% VAT)
- Email notification integration ready

### Animations
- Page load fade-in effects
- Scroll-triggered animations
- Hover effects on interactive elements
- Parallax scrolling on hero section
- Smooth transitions throughout

### Responsive Design
- **Desktop**: Full layout (1200px+)
- **Tablet**: Optimized grid layouts (768px-1199px)
- **Mobile**: Single column layouts (480px-767px)
- **Small Mobile**: Enhanced typography and spacing (< 480px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- Lazy loading for images
- Minified CSS and JavaScript recommended for production
- Optimized image formats
- Efficient animations using CSS transforms
- No external dependencies (fast loading)

## SEO Optimization

- Meta descriptions for all pages
- Semantic HTML structure
- XML sitemap included
- robots.txt configured
- Mobile-friendly responsive design
- Fast page load times
- Proper heading hierarchy (H1, H2, H3)

## API Integration Ready

The quote calculator is ready to integrate with:
- **Google Maps API**: For accurate distance calculation
- **Email Service**: SendGrid, Mailgun, or similar for quote delivery
- **Payment Gateway**: Stripe, Paystack, or similar
- **CRM System**: For customer management
- **Analytics**: Google Analytics for tracking

## Security Considerations

- Form validation on client-side
- Ready for server-side validation
- HTTPS recommended in production
- No sensitive data stored in frontend
- CSRF protection should be implemented on backend

## Maintenance

### Regular Updates
- Update pricing quarterly
- Refresh testimonials regularly
- Monitor and update links
- Test on new browser versions
- Update sitemap when adding new pages

## Deployment

### Recommended Hosting
- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **Traditional Hosting**: Shared hosting with FTP
- **Cloud**: AWS S3, Google Cloud Storage, Azure Storage

### Deployment Steps
1. Minify CSS and JavaScript files
2. Optimize all images
3. Update domain in sitemap.xml
4. Configure robots.txt
5. Enable HTTPS
6. Set up CDN for assets
7. Configure caching headers

## Troubleshooting

### Images Not Loading
- Check file paths are correct
- Verify image files exist in `images/` folder
- Check browser console for 404 errors

### Animations Not Working
- Ensure CSS files are loaded correctly
- Check browser console for JavaScript errors
- Verify JavaScript files are in correct order

### Quote Calculator Not Responding
- Check `js/quote.js` is loaded
- Verify form element IDs match JavaScript
- Open browser console to check for errors

## License

This website template is provided as-is for Zeexpress. All content and design are proprietary.

## Support & Contact

For website updates or feature requests, contact the development team.

---

**Last Updated**: January 2024
**Version**: 1.0.0
