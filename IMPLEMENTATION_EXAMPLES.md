# SMILE Website CSS Animations - Implementation Examples

## Real-World Usage Examples

### Example 1: Animated Services Grid

#### Before (Static)
```html
<section class="section">
  <div class="page-shell">
    <h2 class="section-title">Our <em>Services</em></h2>
    <div class="grid-3">
      <div class="card service-card">
        <span class="label">Design</span>
        <h3 class="title">Web Design</h3>
        <p class="text">Beautiful and responsive designs...</p>
        <a href="#" class="link">Learn More →</a>
      </div>
      <!-- More cards... -->
    </div>
  </div>
</section>
```

#### After (With Animations)
```html
<section class="section">
  <div class="page-shell">
    <h2 class="section-title">Our <em>Services</em></h2>
    <div class="grid-3">
      <div class="card service-card animate-fade-up animate-delay-1">
        <span class="label">Design</span>
        <h3 class="title">Web Design</h3>
        <p class="text">Beautiful and responsive designs...</p>
        <a href="#" class="link">Learn More →</a>
      </div>
      <div class="card service-card animate-fade-up animate-delay-2">
        <!-- Card 2 -->
      </div>
      <div class="card service-card animate-fade-up animate-delay-3">
        <!-- Card 3 -->
      </div>
    </div>
  </div>
</section>
```

**What Changed:**
- Added `.animate-fade-up` to each card
- Added `.animate-delay-1`, `.animate-delay-2`, `.animate-delay-3`
- Cards now fade in from bottom with 0.1s stagger
- Automatic hover effects (lift + shadow + border glow)

**CSS Applied (Automatic):**
```css
.card {
  animation: fade-up 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  /* Plus: hover lift, shadow, border highlight */
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 30px 80px rgba(201,168,76,0.2);
  border-color: rgba(201,168,76,0.35);
}
```

---

### Example 2: Animated Team Members Grid

#### Before
```html
<div class="grid-4 team-grid">
  <div class="card team-card">
    <div class="team-avatar">J</div>
    <div class="team-info">
      <h3 class="team-name">John Smith</h3>
      <p class="team-role">Lead Designer</p>
      <span class="team-tag">Design</span>
    </div>
  </div>
  <!-- More team members... -->
</div>
```

#### After
```html
<div class="grid-4 team-grid">
  <div class="card team-card animate-scale-in animate-delay-1">
    <div class="team-avatar">J</div>
    <div class="team-info">
      <h3 class="team-name">John Smith</h3>
      <p class="team-role">Lead Designer</p>
      <span class="team-tag">Design</span>
    </div>
  </div>
  <div class="card team-card animate-scale-in animate-delay-2">
    <!-- Member 2 -->
  </div>
  <div class="card team-card animate-scale-in animate-delay-3">
    <!-- Member 3 -->
  </div>
  <div class="card team-card animate-scale-in animate-delay-4">
    <!-- Member 4 -->
  </div>
</div>
```

**What Changed:**
- Used `.animate-scale-in` instead of `.animate-fade-up` for variety
- Added staggered delays for all 4 members
- Team cards grow in from center (0.92 to 1.0 scale)
- Hover: lift effect + avatar color shift

**CSS Applied:**
```css
.animate-scale-in {
  animation: scale-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  /* Grows from 92% to 100% with fade */
}

.team-card:hover {
  transform: translateY(-6px);
  border-color: rgba(201,168,76,0.2);
}

.team-avatar {
  color: var(--gold-light); /* On card hover */
}
```

---

### Example 3: Animated Portfolio Showcase

#### Before
```html
<section class="section">
  <h2 class="section-title">Recent <em>Projects</em></h2>
  <div class="grid-3 portfolio-grid">
    <div class="card portfolio-card">
      <div class="portfolio-visual">🎨</div>
      <div class="portfolio-meta">
        <span class="portfolio-tag">Branding</span>
        <h3 class="portfolio-name">Logo Design</h3>
        <p class="portfolio-desc">Premium logo design...</p>
      </div>
    </div>
    <!-- More projects... -->
  </div>
</section>
```

#### After
```html
<section class="section">
  <h2 class="section-title">Recent <em>Projects</em></h2>
  <div class="grid-3 portfolio-grid">
    <div class="card portfolio-card animate-slide-in-left animate-delay-1">
      <div class="portfolio-visual">🎨</div>
      <div class="portfolio-meta">
        <span class="portfolio-tag">Branding</span>
        <h3 class="portfolio-name">Logo Design</h3>
        <p class="portfolio-desc">Premium logo design...</p>
      </div>
    </div>
    <div class="card portfolio-card animate-fade-up animate-delay-2">
      <!-- Project 2 -->
    </div>
    <div class="card portfolio-card animate-slide-in-right animate-delay-3">
      <!-- Project 3 -->
    </div>
  </div>
</section>
```

**What Changed:**
- Mix different animations for visual interest
- `.animate-slide-in-left` for left card
- `.animate-fade-up` for center card
- `.animate-slide-in-right` for right card
- All have hover effects (lift + enhanced shadow)

**CSS Applied:**
```css
.animate-slide-in-left {
  animation: slide-in-left 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.animate-slide-in-right {
  animation: slide-in-right 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.portfolio-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 30px 80px rgba(201,168,76,0.15);
}
```

---

### Example 4: Animated Statistics Section

#### Before
```html
<div class="stat-grid">
  <div class="stat-panel">
    <div class="stat-number">500+</div>
    <div class="stat-label">Projects</div>
  </div>
  <div class="stat-panel">
    <div class="stat-number">98%</div>
    <div class="stat-label">Satisfaction</div>
  </div>
  <!-- More stats... -->
</div>
```

#### After
```html
<div class="stat-grid">
  <div class="stat-panel animate-fade-up animate-delay-1">
    <div class="stat-number">500+</div>
    <div class="stat-label">Projects</div>
  </div>
  <div class="stat-panel animate-fade-up animate-delay-2">
    <div class="stat-number">98%</div>
    <div class="stat-label">Satisfaction</div>
  </div>
  <div class="stat-panel animate-fade-up animate-delay-3">
    <div class="stat-number">10+</div>
    <div class="stat-label">Years</div>
  </div>
  <div class="stat-panel animate-fade-up animate-delay-4">
    <div class="stat-number">50+</div>
    <div class="stat-label">Team Members</div>
  </div>
</div>
```

**What Changed:**
- Added `.animate-fade-up` to each stat
- Staggered with delays 0.1s apart
- Stats cascade in from bottom
- Automatic hover: lift + shadow glow

**CSS Applied:**
```css
.stat-panel {
  animation: fade-up 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.stat-panel:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(201,168,76,0.15);
  border-color: rgba(201,168,76,0.2);
}
```

---

### Example 5: Animated News/Blog Cards

#### Before
```html
<div class="grid-2 news-grid">
  <div class="card news-card">
    <div class="news-visual">📰</div>
    <div class="news-meta">
      <span class="news-date">January 15, 2024</span>
      <h3 class="news-title">Latest Trends</h3>
      <p class="news-text">Exploring new design trends...</p>
    </div>
  </div>
  <!-- More news items... -->
</div>
```

#### After
```html
<div class="grid-2 news-grid">
  <div class="card news-card animate-fade-up animate-delay-1">
    <div class="news-visual">📰</div>
    <div class="news-meta">
      <span class="news-date">January 15, 2024</span>
      <h3 class="news-title">Latest Trends</h3>
      <p class="news-text">Exploring new design trends...</p>
    </div>
  </div>
  <div class="card news-card animate-fade-up animate-delay-2">
    <!-- News item 2 -->
  </div>
  <div class="card news-card animate-fade-up animate-delay-3">
    <!-- News item 3 -->
  </div>
  <div class="card news-card animate-fade-up animate-delay-4">
    <!-- News item 4 -->
  </div>
</div>
```

**CSS Applied:**
```css
.news-card {
  animation: fade-up 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.news-card:hover {
  transform: translateY(-4px);
  border-color: rgba(201,168,76,0.15);
  box-shadow: 0 20px 60px rgba(201,168,76,0.1);
}

.news-visual {
  transition: background-color 0.4s ease, color 0.4s ease;
}

.news-card:hover .news-visual {
  color: rgba(247,247,245,0.28);
}
```

---

### Example 6: Hero Section with Animations

The hero section has **automatic animations**:

#### What You Get:
```html
<section class="hero">
  <!-- Hero background with fade-in animation (0.8s, 0.2s delay) -->
  <div class="hero-grid">
    <div class="hero-copy">
      <!-- Automatically fades up (0.7s, 0.1s delay) -->
      <span class="hero-eyebrow">Welcome</span>
      <h1 class="hero-title">Amazing <em>Solutions</em></h1>
      <p class="hero-text">Description here...</p>
      <div class="hero-actions">
        <button class="btn btn-primary">Get Started</button>
        <!-- Buttons have hover animations automatically -->
      </div>
    </div>
    <div class="hero-visual">
      <!-- Automatically scales in (0.7s, 0.2s delay) -->
      <!-- Hover: scales 1.02x with enhanced shadow -->
    </div>
  </div>
</section>
```

**No changes needed** - all animations work automatically!

---

### Example 7: Contact Form with Animations

#### Before
```html
<form class="contact-form">
  <div class="form-group">
    <label>Name</label>
    <input type="text" placeholder="Your name">
  </div>
  <div class="form-group">
    <label>Email</label>
    <input type="email" placeholder="Your email">
  </div>
  <button type="submit" class="btn btn-primary">Send</button>
</form>
```

#### After (Same HTML, Enhanced by CSS)
```html
<form class="contact-form">
  <!-- No HTML changes needed! -->
  <div class="form-group">
    <label>Name</label>
    <input type="text" placeholder="Your name">
    <!-- On hover: background brightens, border highlight -->
    <!-- On focus: gold border + glow ring -->
  </div>
  <div class="form-group">
    <label>Email</label>
    <input type="email" placeholder="Your email">
    <!-- Same animations -->
  </div>
  <button type="submit" class="btn btn-primary">
    <!-- Hover: lift + gold shadow -->
    <!-- Active: returns to normal position -->
  </button>
</form>
```

**CSS Applied Automatically:**
```css
input:hover {
  background: rgba(255,255,255,0.07);
  border-color: rgba(250,250,248,0.18);
}

input:focus {
  background: rgba(255,255,255,0.08);
  border-color: rgba(201,168,76,0.3);
  box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(201,168,76,0.25);
}

.btn:active {
  transform: translateY(0);
}
```

---

## CSS Properties Used

### Transform Animations (GPU Accelerated)
```css
transform: translateY(-8px);        /* Lift effect */
transform: translateX(8px);         /* Slide effect */
transform: scale(1.02);             /* Zoom effect */
```

### Opacity Animations
```css
opacity: 0 → 1                      /* Fade effect */
```

### Color Transitions
```css
color: rgba(247,247,245,0.65) → var(--gold);
border-color: transparent → rgba(201,168,76,0.35);
background-color: rgba(255,255,255,0.04) → rgba(255,255,255,0.07);
box-shadow: normal → enhanced glow;
```

### Easing Functions Used
```css
cubic-bezier(0.34, 1.56, 0.64, 1)  /* Premium bounce */
ease-out                             /* Natural deceleration */
ease                                 /* Smooth standard */
```

---

## Summary: What Gets Animated Automatically

✅ **Buttons** - Hover lift + shadow glow  
✅ **Cards** - Hover lift + overlay glow + border highlight  
✅ **Navigation** - Underline growth + color change  
✅ **Forms** - Focus border glow + background shift  
✅ **Hero** - Page load fade-in + content cascade  
✅ **Footer Links** - Hover slide + color shift  
✅ **All interactive elements** - Smooth transitions  

## Just Add Classes for Page Load Animations

```html
<div class="grid-3">
  <div class="card animate-fade-up animate-delay-1"></div>
  <div class="card animate-fade-up animate-delay-2"></div>
  <div class="card animate-fade-up animate-delay-3"></div>
</div>
```

**That's it!** CSS handles everything else automatically.
