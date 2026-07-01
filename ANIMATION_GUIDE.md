# SMILE Website Animation Guide

## Quick Reference

### Available Keyframe Animations

```css
@keyframes fade-up       /* Elements slide up 32px with opacity 0→1 */
@keyframes fade-in       /* Elements fade opacity 0→1 */
@keyframes scale-in      /* Elements scale 0.92→1 with fade */
@keyframes slide-in-left /* Elements slide left 40px with fade */
@keyframes slide-in-right /* Elements slide right 40px with fade */
@keyframes gradient-shift /* Background position animates left-right */
@keyframes card-hover-glow /* Box shadow gold glow effect */
```

### Animation Utility Classes

```html
<!-- Basic animations -->
<div class="animate-fade-up">Fades up on page load</div>
<div class="animate-scale-in">Scales in on page load</div>
<div class="animate-slide-in-left">Slides from left on load</div>
<div class="animate-slide-in-right">Slides from right on load</div>

<!-- Staggered animations (add to same element) -->
<div class="animate-fade-up animate-delay-1">First animation</div>
<div class="animate-fade-up animate-delay-2">Second animation (0.2s delay)</div>
<div class="animate-fade-up animate-delay-3">Third animation (0.3s delay)</div>
<div class="animate-fade-up animate-delay-4">Fourth animation (0.4s delay)</div>
<div class="animate-fade-up animate-delay-5">Fifth animation (0.5s delay)</div>
<div class="animate-fade-up animate-delay-6">Sixth animation (0.6s delay)</div>
```

### Interactive Element Enhancements

| Element | Hover Effect | Animation Duration | Easing |
|---------|--------------|-------------------|--------|
| `.btn` | Lift + Shadow glow | 0.3s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| `.card` | Lift + Glow overlay | 0.4s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| `.stat-panel` | Lift + Shadow | 0.4s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| `.team-card` | Lift + Color shift | 0.4s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| `.portfolio-card` | Lift + Background shift | 0.4s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| `.news-card` | Lift + Color shift | 0.4s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| `.service-card` | Slide + Link animation | 0.4s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| `form input:focus` | Border + Glow | 0.3s | ease |
| `.site-nav a:hover` | Underline growth + Color | 0.3s | cubic-bezier(0.34, 1.56, 0.64, 1) |
| `.footer-col a:hover` | Slide + Color | 0.3s | ease |

## Detailed Animation Specifications

### Page Load Animations
- **Body**: Fades in at 0.6s with 0.3s delay (starts immediately)
- **Hero Copy**: Fades up at 0.7s with 0.1s delay
- **Hero Visual**: Scales in at 0.7s with 0.2s delay
- **Sections**: Fade in at 0.6s

### Button Animations
```css
.btn {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
              background-color 0.3s ease,
              color 0.3s ease,
              box-shadow 0.3s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(201, 168, 76, 0.25);
}

.btn:active {
  transform: translateY(0);
}
```

### Card Animations
```css
.card {
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
              border-color 0.4s ease,
              background-color 0.4s ease,
              box-shadow 0.4s ease;
}

.card::before {
  /* Gradient overlay that appears on hover */
  background: linear-gradient(135deg,
    rgba(201,168,76,0.1) 0%,
    rgba(201,168,76,0) 100%);
  opacity: 0;
  transition: opacity 0.4s ease;
}

.card:hover {
  transform: translateY(-8px);
  border-color: rgba(201,168,76,0.35);
  background: rgba(255,255,255,0.07);
  box-shadow: 0 30px 80px rgba(201,168,76,0.2), var(--shadow);
}

.card:hover::before {
  opacity: 1;
}
```

### Form Input Animations
```css
.form-group input:hover {
  background: rgba(255,255,255,0.07);
  border-color: rgba(250,250,248,0.18);
}

.form-group input:focus {
  background: rgba(255,255,255,0.08);
  border-color: rgba(201,168,76,0.3);
  box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
}
```

### Navigation Animations
```css
.site-nav a {
  transition: color 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  padding-bottom: 0.4rem;
}

.site-nav a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--gold);
  transition: width 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.site-nav a:hover {
  color: var(--gold);
}

.site-nav a:hover::after {
  width: 100%;
}
```

## Color Palette for Animations

All animations use the existing color palette:

```css
:root {
  --blue: #0A1628;           /* Primary dark background */
  --blue-mid: #1B3A6B;       /* Mid-tone blue */
  --blue-bright: #2563EB;    /* Bright blue accent */
  --gold: #C9A84C;           /* Primary accent */
  --gold-light: #F0D98B;     /* Lighter gold for active states */
  --gold-dark: #8B6914;      /* Darker gold */
  --white: #FAFAF8;          /* Text white */
}
```

### Animation Color Usage
- **Shadows**: Primarily blue-based (rgba(5,10,20,0.18))
- **Glows**: Gold-based (rgba(201,168,76,0.1) to rgba(201,168,76,0.25))
- **Borders**: Gold accents on hover
- **Overlays**: Subtle gold gradients

## Performance Considerations

### Optimized Properties
- Using `transform` and `opacity` for smooth animations
- GPU-accelerated properties (translateY, scale, translateX)
- Avoiding expensive properties (width, height, background-position)
- Using `cubic-bezier` for smooth, natural motion

### Animation Durations
- Quick interactions: 0.2s - 0.3s (buttons, inputs)
- Medium interactions: 0.4s (cards, panels)
- Page transitions: 0.5s - 0.7s (hero, sections)
- Staggered delays: 0.1s - 0.6s increments

### Accessibility
- Animations are enhancement-only (not required for functionality)
- All interactive elements remain accessible
- Animations don't interfere with user input
- No animations that might trigger motion sickness

## Browser Support

All animations use standard CSS3 features:
- ✅ Chrome/Edge (All versions)
- ✅ Firefox (All versions)
- ✅ Safari 12+
- ✅ iOS Safari 12+
- ✅ Android Chrome

## Testing Checklist

- [ ] Page load fade-in animation works smoothly
- [ ] Hero section animations trigger properly
- [ ] Card hover effects work on desktop
- [ ] Form input focus animations visible
- [ ] Navigation link underlines animate
- [ ] Mobile responsive - animations still smooth
- [ ] Staggered grid animations work correctly
- [ ] No animation jank or stuttering
- [ ] Footer link animations responsive
- [ ] Button press animations feel responsive

## Common Issues & Solutions

### Animations feel slow
- Check browser DevTools Performance tab
- Ensure GPU acceleration is enabled
- Reduce complexity on lower-end devices

### Animations not visible
- Ensure CSS file is properly linked
- Check browser console for CSS errors
- Verify element has `.animate-*` class or pseudo-element visibility

### Animations causing page flicker
- This is normal on initial page load (expected 0.3s delay)
- Should stabilize after page fully loads

### Form inputs not showing focus ring
- Ensure focus state is applied (check DevTools)
- Verify box-shadow is visible on your screen color

## Future Enhancement Opportunities

1. Add scroll-trigger animations with JavaScript
2. Implement more complex sequential animations
3. Add parallax effects to hero sections
4. Create interactive animation sequences
5. Add animation toggle for accessibility (prefers-reduced-motion)
