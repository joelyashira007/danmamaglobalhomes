# Amama Global Homes - Frontend Setup

## Project Structure

```
Danmama homes/
├── index.html          (Home page - welcome, mission, vision)
├── services.html       (Services page)
├── about.html          (About page - company info, CEO message, map)
├── contact.html        (Contact page - form, social links, address)
├── css/
│   └── style.css       (Main stylesheet - responsive design)
├── js/
│   └── main.js         (JavaScript - interactivity, form handling)
├── assets/
│   ├── logo.svg        (TO BE PROVIDED - your company logo)
│   ├── ceo.svg         (TO BE PROVIDED - CEO photo)
│   ├── placeholder-hero.svg  (TO BE PROVIDED - hero image)
│   └── [other images]  (TO BE PROVIDED - as needed)
└── README.md           (This file)
```

## Files Overview

### HTML Pages
- **index.html** - Home page with welcome note, mission & vision
- **services.html** - List of 7 services (6 active, 1 grayed out: B Solar Installations)
- **about.html** - Company details, CEO message, map embed
- **contact.html** - Contact form, social media links, office address/map

### CSS
- **css/style.css** - Clean, readable styling with mobile responsiveness
  - Reusable classes (.btn, .container, utility classes)
  - Color scheme: Primary #0066cc (blue)
  - Mobile-first responsive design

### JavaScript
- **js/main.js** - Vanilla JS (no frameworks)
  - Mobile menu toggle
  - Active nav link highlighting
  - Contact form handling
  - Year auto-update in footer
  - Ready for Django backend integration

## What You Need to Provide

1. **Logo** - Place `assets/logo.svg` or `.png`
2. **CEO Photo** - Place in `assets/ceo.svg` or `.png`
3. **Hero Image** - For home page hero section
4. **Social Media Handles** - Update in contact.html (Facebook, Twitter, Instagram, LinkedIn)
5. **Office Address** - Replace placeholder address in contact.html
6. **Google Maps Embed URL** - Update the iframe src in about.html and contact.html

## How to Use

1. Open `index.html` in a browser to view the site
2. All pages are linked via navigation
3. Update placeholder text marked with comments like `<!-- Replace with... -->`
4. Add your images to the `assets/` folder
5. Modify `css/style.css` for any design adjustments
6. All form data logs to console (ready to connect to Django backend later)

## Key Features

✅ Clean, readable HTML structure  
✅ Responsive design (mobile, tablet, desktop)  
✅ Mobile menu toggle  
✅ Service cards with hover effects  
✅ Contact form with validation  
✅ Footer with current year auto-update  
✅ Smooth scroll navigation  
✅ Placeholder comments for easy customization  

## Next Steps

After you save this frontend and verify everything looks good, we can proceed with the **Django backend** setup:
- Models for services, properties, contact submissions
- Views for API endpoints
- Templates integration with the frontend
- Static files and media handling

Ready to move forward with the backend? Let me know! 🚀
