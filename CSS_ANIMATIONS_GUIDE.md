# CSS Animations & Modern Cards - Quick Reference Guide

## 🎯 New Animation Classes

### Page Transitions
```html
<!-- Smooth page entrance with fade and slide -->
<div class="animate-page-transition">Content</div>
```

### Scroll-Based Animations
```html
<!-- Element animates when scrolled into view -->
<div class="scroll-animate">Fades in on scroll</div>

<!-- Add staggered delays for multiple elements -->
<div class="scroll-animate scroll-delay-1">First element</div>
<div class="scroll-animate scroll-delay-2">Second element</div>
<div class="scroll-animate scroll-delay-3">Third element</div>
<div class="scroll-animate scroll-delay-4">Fourth element</div>
<div class="scroll-animate scroll-delay-5">Fifth element</div>
```

To activate scroll animations with JavaScript:
```javascript
const elements = document.querySelectorAll('.scroll-animate');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
});
elements.forEach(el => observer.observe(el));
```

### Entrance Animations
```html
<!-- Smooth horizontal slide from left -->
<div class="animate-smooth-slide">Content slides in</div>

<!-- Bouncy entrance animation -->
<div class="animate-bounce-in">Bounces in with scale</div>

<!-- Lift effect animation -->
<div class="animate-lift">Lifts into place</div>
```

### Continuous Animations
```html
<!-- Glowing pulse effect (infinite) -->
<div class="animate-glow">Glows continuously</div>

<!-- Soft opacity pulse (infinite) -->
<div class="animate-soft-glow">Pulses softly</div>
```

---

## 🎨 Modern Card Components

### Basic Modern Card
```html
<div class="card card-modern">
  <h3 class="card-title">Card Title</h3>
  <p class="card-body">Card content with glass-morphism effect</p>
</div>
```

### Service Card (Modern)
```html
<div class="card card-service">
  <div>
    <h3 class="card-service-title">Service Name</h3>
    <p class="card-service-desc">Service description and features</p>
  </div>
  <a href="#" class="link">Learn More →</a>
</div>
```

**Features:**
- Glass-morphism backdrop blur
- Smooth lift on hover (translateY -4px)
- Color transitions on text
- Shadow enhancement on hover

### Portfolio Card (Modern)
```html
<div class="card card-portfolio">
  <div class="card-portfolio-image">📱</div>
  <div class="card-portfolio-meta">
    <span class="card-portfolio-tag">Category</span>
    <h3 class="card-portfolio-name">Project Name</h3>
    <p class="card-portfolio-desc">Project description</p>
  </div>
</div>
```

**Features:**
- Gradient image background
- Grid layout (image + meta)
- Smooth lift on hover
- Interactive tag styling

### Team Card (Modern)
```html
<div class="card card-team">
  <div class="card-team-avatar">👤</div>
  <div class="card-team-info">
    <h3 class="card-team-name">Team Member</h3>
    <p class="card-team-role">Role / Position</p>
    <span class="card-team-tag">Skill</span>
  </div>
</div>
```

**Features:**
- Avatar section with gradient background
- Overlay gradient effect on hover
- Name and role with color transitions
- Interactive skill tags
- Enhanced shadow on hover

---

## ✨ Hover Effects Showcase

### All Cards Include:
- **Lift Effect**: Cards move up by 4px with smooth easing
- **Shadow Enhancement**: Deeper, more pronounced shadows on hover
- **Color Transitions**: Text and border colors brighten
- **Backdrop Blur**: Glass-morphism blur increases slightly
- **Border Glow**: Gold accent becomes more prominent

### Buttons Include:
- **Subtle Lift**: Buttons move up by 2px
- **Smooth Transitions**: 0.3s duration with bounce easing
- **Active State**: Returns to normal position when clicked

---

## 🎬 Animation Durations & Easing

| Animation | Duration | Easing |
|-----------|----------|--------|
| page-transition | 0.5s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| smooth-slide | 0.4s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| bounce-in | 0.6s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| glow-pulse | 2s (infinite) | ease-in-out |
| lift-hover | 0.6s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| soft-glow | 3s (infinite) | ease-in-out |
| scroll-animate | 0.6s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Card hover | 0.4s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Button hover | 0.3s | cubic-bezier(0.34, 1.56, 0.64, 1) |

---

## 🚀 Performance Notes

### GPU Acceleration
All animations use GPU-accelerated properties only:
- ✅ `transform` (translate, scale, rotate)
- ✅ `opacity` (fade effects)
- ✅ `box-shadow` (with care)

**NOT used** (CPU-intensive):
- ❌ width, height, position changes
- ❌ padding, margin adjustments
- ❌ background-color (uses opacity instead)

### Browser Compatibility
- ✅ Modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ Backdrop filter (with -webkit- prefix for Safari)
- ✅ CSS variables supported across all modern browsers

---

## 📝 Best Practices

### When to Use Each Card Type
- **`.card`** - Generic container (article, highlight)
- **`.card-modern`** - Featured content with glass effect
- **`.card-service`** - Service offerings, features
- **`.card-portfolio`** - Project showcases, work samples
- **`.card-team`** - Team members, profiles

### Staggering Multiple Elements
Use delay classes for cascade effects:
```html
<div class="scroll-animate scroll-delay-1"></div>
<div class="scroll-animate scroll-delay-2"></div>
<div class="scroll-animate scroll-delay-3"></div>
```

Or use animation classes with delay classes:
```html
<div class="animate-fade-up animate-delay-1"></div>
<div class="animate-fade-up animate-delay-2"></div>
<div class="animate-fade-up animate-delay-3"></div>
```

### Combining Effects
```html
<!-- Card with scroll animation and glowing effect -->
<div class="card card-portfolio scroll-animate animate-glow">
  <div class="card-portfolio-image">🎨</div>
  <div class="card-portfolio-meta">
    <h3>Amazing Project</h3>
  </div>
</div>
```

---

## 🔧 Customization

### Modifying Animation Speed
Edit the duration in the animation class:
```css
.animate-page-transition {
  animation: page-transition 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  /* Change 0.5s to 0.8s for slower, 0.3s for faster */
}
```

### Adjusting Card Lift Amount
Edit the hover transform:
```css
.card:hover {
  transform: translateY(-4px); /* Change -4px to -6px or -2px */
  /* ... rest of styles */
}
```

### Changing Glow Color
The glow uses the --gold color variable. To change:
```css
:root {
  --gold: #C9A84C; /* Change this color */
}
```

---

## 📚 Related Documentation
- `ANIMATION_GUIDE.md` - Advanced animation techniques
- `ANIMATION_ENHANCEMENTS.md` - Technical implementation details
- `CSS_ENHANCEMENTS_SUMMARY.txt` - Complete changes summary
