# Scroll Animations Module - Usage Guide

## Overview
`js/animations.js` provides a performant, Intersection Observer-based scroll animation system. It automatically detects and animates elements when they enter the viewport.

## Installation

Add to your HTML file (before closing `</body>` tag, after main.js):

```html
<script src="js/main.js"></script>
<script src="js/animations.js"></script>
```

## Quick Start

### 1. Using Existing CSS Animation Classes

The module works with pre-defined CSS animation classes:

```html
<!-- Fade up animation -->
<div class="animate-fade-up">Content fades in from bottom</div>

<!-- Scale in animation -->
<div class="animate-scale-in">Content scales from small to full</div>

<!-- Slide animations -->
<div class="animate-slide-in-left">Slides in from left</div>
<div class="animate-slide-in-right">Slides in from right</div>
```

### 2. Using Data Attribute

Use `[data-animate]` for custom control:

```html
<div data-animate="fade-up">Custom fade up</div>
<div data-animate="scale-in">Custom scale in</div>
<div data-animate="slide-in-left">Custom slide left</div>
```

Supported animation types:
- `fade-up`
- `fade-in`
- `scale-in`
- `slide-in-left`
- `slide-in-right`

## Staggered Animations for Grids

### Method 1: Wrapping Container

Wrap grid items in a container with `data-stagger`:

```html
<div data-stagger>
  <div class="animate-fade-up grid-item">Item 1</div>
  <div class="animate-fade-up grid-item">Item 2</div>
  <div class="animate-fade-up grid-item">Item 3</div>
</div>
```

The module automatically adds staggered delays (0.1s between each).

### Method 2: Manual Data Attribute

Specify stagger index directly:

```html
<div data-animate="fade-up" data-stagger-index="0">Item 1</div>
<div data-animate="fade-up" data-stagger-index="1">Item 2</div>
<div data-animate="fade-up" data-stagger-index="2">Item 3</div>
```

### Method 3: CSS Delay Classes

Add delay classes directly to elements:

```html
<div class="animate-fade-up animate-delay-1">Item 1</div>
<div class="animate-fade-up animate-delay-2">Item 2</div>
<div class="animate-fade-up animate-delay-3">Item 3</div>
```

Available delay classes: `animate-delay-1` through `animate-delay-6` (0.1s - 0.6s)

## Configuration

### Custom Options

Initialize with custom options before page load:

```html
<script>
  window.scrollAnimationsConfig = {
    threshold: [0, 0.2, 0.5],        // Intersection Observer thresholds
    rootMargin: '0px 0px -100px 0px', // Trigger 100px before entering
    staggerDelay: 0.1,               // Delay between staggered items (seconds)
    animationDuration: 0.6,          // Animation duration (seconds)
    mobileBreakpoint: 768,           // Mobile breakpoint (pixels)
    disableOnMobile: false           // Disable animations on mobile
  };
</script>
<script src="js/animations.js"></script>
```

Then modify `animations.js` line 262 to use the config:

```javascript
function initScrollAnimations() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.scrollAnimations = new ScrollAnimations(window.scrollAnimationsConfig || {});
    });
  } else {
    window.scrollAnimations = new ScrollAnimations(window.scrollAnimationsConfig || {});
  }
}
```

## JavaScript API

Access the scroll animations instance via `window.scrollAnimations`:

### Methods

```javascript
// Manually animate an element
window.scrollAnimations.animateNow(element);

// Add new dynamic elements
window.scrollAnimations.observeNew(element);
window.scrollAnimations.observeNew([element1, element2]);

// Reset all animations
window.scrollAnimations.reset();

// Clean up
window.scrollAnimations.destroy();
```

### Example - Dynamic Content

```javascript
// Load new content via AJAX
function loadMoreItems() {
  const newItems = document.querySelectorAll('.new-item');
  window.scrollAnimations.observeNew(newItems);
}
```

## Performance Features

✅ **Intersection Observer** - Efficient, native browser API  
✅ **requestAnimationFrame** - Smooth 60fps animations  
✅ **One-time animations** - Elements only animate once  
✅ **No jank** - Animations use GPU-accelerated CSS transforms  
✅ **Mobile optimized** - Optional disable on mobile devices  
✅ **Zero dependencies** - Pure vanilla JavaScript  

## CSS Classes Reference

Available pre-defined animations in `css/styles.css`:

| Class | Animation |
|-------|-----------|
| `.animate-fade-up` | Fade in + slide up (0.6s) |
| `.animate-fade-in` | Fade in only (0.5s) |
| `.animate-scale-in` | Scale from 90% to 100% (0.5s) |
| `.animate-slide-in-left` | Slide in from left (0.5s) |
| `.animate-slide-in-right` | Slide in from right (0.5s) |

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full |
| Firefox | ✅ Full |
| Safari | ✅ Full |
| Edge | ✅ Full |
| IE 11 | ❌ Not supported |

Requires:
- Intersection Observer API
- CSS Transforms
- CSS Animations

## Troubleshooting

### Elements not animating?

1. Check elements are visible in viewport
2. Verify CSS classes exist in `styles.css`
3. Check browser console for errors
4. Ensure script loads after DOM ready

### Animations not smooth?

1. Check GPU acceleration: ensure transforms/opacity used
2. Reduce animation duration if too long
3. Check device performance (mobile)

### Stagger not working?

1. Ensure parent has `data-stagger` attribute
2. Verify child elements have animation classes
3. Check stagger delay value (default 0.1s)

## Real-world Examples

### Hero Section with Fade-up

```html
<section class="hero">
  <h1 class="animate-fade-up">Welcome</h1>
  <p class="animate-fade-up animate-delay-1">Subtitle here</p>
  <button class="btn animate-fade-up animate-delay-2">CTA</button>
</section>
```

### Feature Cards Grid

```html
<div class="features-grid" data-stagger>
  <article class="card animate-scale-in">
    <h3>Feature 1</h3>
  </article>
  <article class="card animate-scale-in">
    <h3>Feature 2</h3>
  </article>
  <article class="card animate-scale-in">
    <h3>Feature 3</h3>
  </article>
</div>
```

### Team Members with Stagger Index

```html
<div class="team-grid">
  <div class="member" data-animate="fade-up" data-stagger-index="0">Alice</div>
  <div class="member" data-animate="fade-up" data-stagger-index="1">Bob</div>
  <div class="member" data-animate="fade-up" data-stagger-index="2">Carol</div>
</div>
```

## Integration with main.js

The animations module works alongside `main.js`:

1. **Load order**: `main.js` loads first, then `animations.js`
2. **No conflicts**: Separate namespaces, no shared state
3. **Cooperative**: Both can modify DOM independently
4. **Compatible**: Animations respect existing page structure

## Notes

- Animations trigger once per page visit (not on every scroll pass)
- Mobile breakpoint can be configured (default 768px)
- All animations use CSS, so no JavaScript re-paints during animation
- Module auto-initializes on DOM ready

## Support

For issues or customization, check:
- `ANIMATION_GUIDE.md` - Advanced animation patterns
- `CSS_ENHANCEMENTS_SUMMARY.txt` - CSS animation details
- `VERIFICATION_CHECKLIST.md` - Testing checklist
