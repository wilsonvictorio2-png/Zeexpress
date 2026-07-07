# Zeexpress Website 🏍️

**Rain. Flood. We Deliver.**

Zeexpress is a professional, modern website for a fast bike dispatch service operating across Lagos, Nigeria.

## 🎨 Features

### 🎭 Brand & Design
- **Colors**: Deep Purple (#6B2C91) + Gold/Yellow (#FFD700)
- **Theme**: "Rain. Flood. We Deliver." - Fast bike dispatch
- **Responsive**: Works perfectly on all devices (desktop, tablet, mobile)
- **Animations**: Smooth transitions, scroll animations, floating effects

### 🚀 Core Features
- **Instant Quote Calculator**: Get delivery costs in seconds
  - Service types: Express, Standard, Scheduled
  - Weight surcharges
  - Package type fees (documents, food, electronics, fragile)
- **WhatsApp Integration**: Direct booking links
- **Transparent Pricing**: Complete rate breakdown
- **Service Pages**: Home, Rates, About
- **Contact Forms**: Easy customer communication
- **Mobile-Friendly**: Perfect for on-the-go booking

### 📱 Services
- **Express Same-Day**: 1-2 hours delivery (₦500 base + ₦50/km)
- **Standard**: 2-4 hours delivery (₦300 base + ₦30/km)
- **Scheduled**: Next day delivery (₦200 base + ₦20/km)
- **Lagos Wide Coverage**: From Surulere to Lekki, Ikeja to Ajah

## 📂 Project Structure

```
zeexpress-website/
├── index.html              # Home page
├── rates.html              # Pricing & rates
├── about.html              # Company info
├── css/
│   ├── style.css           # Main styles (purple & gold theme)
│   ├── animations.css       # Animations
│   └── responsive.css       # Mobile responsiveness
├── js/
│   ├── main.js             # Navigation & core functionality
│   ├── quote.js            # Quote calculator logic
│   └── animations.js        # Scroll animations
├── sitemap.xml
├── robots.txt
└── README.md
```

## 🛠️ How to Use

### Local Development
1. Open `index.html` in your browser
2. Test the quote calculator
3. Try WhatsApp links (they work on mobile)

### With a Local Server

**Python 3:**
```bash
python -m http.server 8000
open http://localhost:8000
```

**Node.js:**
```bash
npx http-server
```

## 🎨 Customization

### Colors
Edit in `css/style.css`:
```css
:root {
    --primary-color: #6B2C91;      /* Deep Purple */
    --secondary-color: #FFD700;    /* Gold/Yellow */
}
```

### Contact Info
Update in all HTML files:
- WhatsApp: `+234 816 441 8795`
- Instagram: `@zeexpress.ng`
- Hours: `24/7 Available`

### Pricing
Edit in `js/quote.js` - `pricingConfig` object:
- Service types and their rates
- Weight surcharges
- Package type surcharges

## 📊 Pricing Structure

### Service Types
| Service | Base Rate | Per km | Time |
|---------|-----------|--------|------|
| Express | ₦500 | ₦50 | 1-2 hours |
| Standard | ₦300 | ₦30 | 2-4 hours |
| Scheduled | ₦200 | ₦20 | Next day |

### Package Types
| Type | Surcharge |
|------|----------|
| Documents | ₦0 |
| General Goods | ₦0 |
| Food/Takeaway | ₦200 |
| Fragile | ₦500 |
| Electronics | ₦800 |

### Weight Surcharges
| Weight | Surcharge |
|--------|----------|
| 0-2 kg | ₦0 |
| 2-5 kg | ₦200 |
| 5-10 kg | ₦500 |
| 10-20 kg | ₦1,000 |
| 20+ kg | Custom quote |

## ⭐ Key Features

✅ **Fast & Reliable**: Bike dispatch with real-time tracking  
✅ **Easy Booking**: One-click WhatsApp booking  
✅ **Transparent Pricing**: No hidden charges  
✅ **24/7 Support**: WhatsApp available anytime  
✅ **Volume Discounts**: Special rates for businesses  
✅ **Mobile-First**: Optimized for smartphone users  
✅ **SEO Ready**: Meta tags, structured HTML  
✅ **Professional Design**: Modern, clean interface  

## 📱 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Recommended Hosts
- **Netlify** (drag & drop)
- **Vercel** (git integration)
- **GitHub Pages** (free)
- **Shared Hosting** (traditional)
- **AWS S3** (cloud)

### Quick Deploy to Netlify
1. Push to GitHub
2. Connect repo to Netlify
3. Auto-deploys on every push

## 📈 Future Enhancements

- [ ] Real GPS tracking integration
- [ ] Email quote confirmations
- [ ] Order history dashboard
- [ ] Payment gateway integration
- [ ] Rider app
- [ ] Customer reviews/ratings
- [ ] SMS notifications
- [ ] Multi-language support

## 📞 Support

**WhatsApp**: +234 816 441 8795  
**Instagram**: @zeexpress.ng  
**Hours**: 24/7 Available

---

**Built with ❤️ for Lagos**  
*Rain. Flood. We Deliver.* 🏍️
