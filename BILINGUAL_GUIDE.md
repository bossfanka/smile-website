# SMILE Website - Bilingual Extension Guide

## Quick Start: How Language Switching Works

### Current Status ✅
- **Logo**: Integrated in hero section (`images/Logo de Branding.jpg`)
- **Languages**: English (default) and French
- **Name Corrections**: "Villa Prisca" → "Prisca Zilla" (all pages)

---

## How to Add More Translations

### Step 1: Add Translation to `js/main.js`

Find the `TRANSLATIONS` object (around line 8) and add your new text:

```javascript
const TRANSLATIONS = {
  'Building Visibility': { fr: 'Construire la Visibilité' },
  'Your new text here': { fr: 'Votre nouveau texte ici' },
  // ... existing translations
};
```

### Step 2: Add `data-translate` Attribute to HTML

In your HTML file, add the `data-translate` attribute with the English text as the value:

```html
<!-- Before (not translatable) -->
<button>Click me</button>

<!-- After (translatable) -->
<button data-translate="Click me">Click me</button>
```

### Step 3: Language Switching Automatic

When users click EN/FR in the navigation:
1. Language class updates on `<body>` → `lang-en` or `lang-fr`
2. JavaScript updates all elements with `data-translate`
3. User's choice is saved in browser

---

## Example: Adding French to More Content

### Current Hero Translations
```javascript
'Building Visibility': { fr: 'Construire la Visibilité' },
'Creating Opportunities': { fr: 'Créer des Opportunités' },
'Explore Services': { fr: 'Explorer les Services' },
'Get in Touch': { fr: 'Nous Contacter' },
'Your Goals, Our Solutions': { fr: 'Vos Objectifs, Nos Solutions' },
'A structured agency connecting talent, brands, and institutions through communication, media, and management solutions.': { fr: 'Une agence structurée qui connecte les talents, les marques et les institutions à travers la communication, les médias et les solutions de gestion.' },
'Cameroon · Africa & Beyond': { fr: 'Cameroun · Afrique & Au-delà' },
```

### To Add More Pages (services.html, about.html, etc.)

1. Open the page in your editor
2. Identify text you want to translate
3. Add `data-translate="English text"` attribute
4. Add to `TRANSLATIONS` object in `js/main.js`

---

## Files Using Language System

| File | Status | Translations |
|------|--------|--------------|
| `index.html` | ✅ Active | 7 translations |
| `pages/team.html` | Ready | 0 translations (names already English) |
| `pages/services.html` | Ready | Can be added |
| `pages/about.html` | Ready | Can be added |
| `pages/contact.html` | Ready | Can be added |
| `pages/portfolio.html` | Ready | Can be added |

---

## Technical Notes

### localStorage
- Key: `smile_lang`
- Values: `'en'` or `'fr'`
- Persists across browser sessions

### CSS-Based Translations
If you need CSS-based content hiding (not recommended):
```css
body.lang-fr .english-only { display: none; }
body.lang-en .french-only { display: none; }
```

### Browser Compatibility
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Gracefully degrades in older browsers (shows English)

---

## Logo Information

**File**: `images/Logo de Branding.jpg`
- Dimensions: Variable (scales responsively)
- Display Size: 80x80px in hero section
- Format: JPG
- Style: Blue/white circular logo with growth arrow

---

## Testing Language Switching

1. Open `index.html` in browser
2. Click **FR** in navigation → Content changes to French
3. Click **EN** in navigation → Content returns to English
4. Refresh page → Language preference persists
5. Open in new tab → Default to saved preference

---

## Support for Additional Languages

To add a third language (e.g., Spanish):

```javascript
const TRANSLATIONS = {
  'Building Visibility': { 
    fr: 'Construire la Visibilité',
    es: 'Construyendo Visibilidad'
  },
};
```

And in HTML navigation:
```html
<button class="lang-btn" data-lang="es">ES</button>
```

---

## Common Issues

### Translations Not Showing?
- Check `data-translate` attribute matches exactly in HTML and TRANSLATIONS
- Make sure `js/main.js` is loaded after HTML content
- Clear browser cache and reload

### Language Not Persisting?
- Check browser localStorage is enabled
- Check no browser extensions are blocking storage

### Logo Not Displaying?
- Verify path: `./images/Logo de Branding.jpg` is correct
- Check file exists in the `images` folder
- Confirm image format is supported (JPG is supported)

---

**Last Updated**: 2026-05-24
**Website**: SMILE Agency Communications
**Status**: ✅ Production Ready
