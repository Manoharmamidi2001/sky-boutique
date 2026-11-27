# Project: Premium Boutique Fitness Studio Website

Act as a world-class creative director, senior UI/UX designer, motion designer, and senior Next.js frontend engineer.

Your task is to design and implement a visually stunning, premium, conversion-focused website for a **Boutique Fitness Studio**.

The website must feel like a high-end boutique wellness and fitness brand, NOT a traditional commercial gym website.

The design should communicate:

- Premium lifestyle.
- Personalized fitness experiences.
- Wellness and mindful movement.
- Expert-led training.
- Small-group fitness.
- Community and belonging.
- Modern, elegant simplicity.

Do not create a generic fitness template. Build a distinctive visual identity with exceptional typography, layouts, photography, interactions, and animation.

---

## 1. First: Inspect the existing project

Before writing code:

1. Inspect the entire existing project structure.
2. Identify the current Next.js version, routing approach, styling setup, and dependencies.
3. Check whether the project uses JavaScript or TypeScript.
4. Review existing reusable components and assets.
5. Preserve working configurations and existing conventions.
6. Do not unnecessarily replace the project architecture.
7. Create a concise implementation plan, then immediately proceed with implementation.

Use JSX if the existing project uses JavaScript.

Do not stop after producing a plan. Implement the complete website.

---

## 2. Brand identity and visual direction

Design direction:

**Modern Boutique Wellness × Editorial Luxury × Contemporary Fitness**

The website should resemble a premium wellness and lifestyle brand.

Avoid:

- Traditional bodybuilding gym aesthetics.
- Black-and-red fitness website templates.
- Excessive gradients.
- Excessive glassmorphism.
- Generic dashboard-style cards.
- Overcrowded layouts.
- Excessive rounded corners.
- Too many decorative icons.
- Unnecessary animation.

Use whitespace generously. Combine large editorial typography, beautiful photography, asymmetric layouts, subtle borders, and sophisticated visual hierarchy.

### Primary color palette

Use the following design tokens consistently:

- Warm Ivory: #F5F1E9
- Deep Forest Green: #183D32
- Terracotta: #C77B5A
- Sand Beige: #DCD2C2
- Charcoal: #292820
- White: #FFFFFF
- Muted Text: #77756D
- Border: #E5DED2

Color distribution:

- 60% Warm Ivory / White.
- 25% Deep Forest Green.
- 10% Sand Beige.
- 5% Terracotta.

Use Deep Forest Green for major CTAs, selected backgrounds, and important brand elements.

Use Terracotta sparingly for accents, small labels, and hover details.

### Typography

Use:

- Playfair Display or Cormorant Garamond for editorial headings.
- DM Sans or Inter for body text.
- Uppercase micro-labels with subtle letter spacing.

Use large responsive typography with clamp().

Headings should have strong visual presence without looking oversized or difficult to read.

---

## 3. Website structure

Build a complete single-page website with the following sections.

### Section 1: Navigation

Create an elegant, responsive navigation bar.

Include:

- Brand logo / wordmark.
- Studio.
- Classes.
- Experience.
- Trainers.
- Schedule.
- Membership.
- Contact.
- Book a Class CTA.

Behavior:

- Transparent or minimal navbar over the hero.
- Transition to an ivory background when scrolling.
- Smooth active-section indication.
- Mobile menu with animated opening and closing.
- CTA remains easy to access.
- Subtle hover transitions.

### Section 2: Hero

Create an outstanding editorial-style hero section.

Layout:

- Full-width cinematic fitness photograph.
- Large editorial headline.
- Small introductory eyebrow label.
- Supporting description.
- Two CTA buttons.
- Elegant scroll indicator.

Suggested content:

Eyebrow:
A DIFFERENT KIND OF FITNESS EXPERIENCE

Headline:
"Move Better.
Feel Stronger.
Live Fully."

Supporting text:
"Discover a more personal approach to fitness, where expert guidance, intentional movement, and community come together."

Buttons:

- Explore Our Classes
- Book Your First Session

Design:

- Large photographic background or asymmetric image-and-text layout.
- Warm neutral overlays.
- Sophisticated typography.
- Beautiful composition.
- Mobile-first responsiveness.

Do not make the hero look like a traditional gym advertisement.

### Section 3: Studio Philosophy

Create a premium editorial introduction section.

Heading:
"Fitness, Designed Around You."

Description:
"More than a place to work out. A space to move with intention, build confidence, and become part of a community."

Include:

- One large studio photograph.
- Supporting editorial copy.
- Small decorative typography.
- A clear visual hierarchy.

Use an asymmetric two-column layout.

### Section 4: Our Classes

Create a visually impressive class discovery section.

Potential class categories:

- Pilates.
- Yoga.
- Functional Training.
- Strength & Conditioning.
- HIIT.
- Personal Training.

Each class should include:

- Class image.
- Class name.
- Short description.
- Duration placeholder.
- Level placeholder.
- Discover Class link.

Use an editorial image grid instead of ordinary repetitive cards.

Interactions:

- Image scale on hover.
- Elegant text transitions.
- Subtle arrow movement.
- Staggered scroll reveal.

Important: Treat the class list as editable business data. Do not imply that every class is available at the real studio until confirmed.

### Section 5: The Studio Experience

Heading:
"Small Details. Big Difference."

Showcase four experience benefits:

1. Personal Attention.
2. Expert-Led Sessions.
3. Welcoming Community.
4. Intentional Training.

Use an attractive visual composition with numbers, typography, images, and subtle decorative details.

Avoid generic icon cards.

### Section 6: Meet the Trainers

Heading:
"Guidance That Moves You Forward."

Create a beautiful instructor profile section.

Each profile should support:

- Trainer photograph.
- Name.
- Specialization.
- Short biography.
- Years of experience, only if verified.
- Social profile, if available.

Use large portrait photography and editorial layouts.

On hover:

- Image zoom.
- Overlay details.
- Subtle arrow animation.

Do not fabricate trainer names, qualifications, or professional experience.

### Section 7: Weekly Class Schedule

Create an interactive weekly class timetable.

Features:

- Monday to Sunday navigation.
- Class name.
- Instructor.
- Time.
- Duration.
- Difficulty level.
- Book Class CTA.
- Mobile-friendly schedule presentation.

Use realistic placeholder entries clearly marked as sample content.

The schedule should be driven by centralized data so the studio owner can update it easily.

### Section 8: Membership & Packages

Heading:
"Find Your Rhythm."

Create three membership options:

1. First Experience.
2. Class Pack.
3. Monthly Membership.

Each should have:

- Name.
- Price placeholder.
- Number of sessions placeholder.
- Validity placeholder.
- Included benefits.
- CTA.

Use premium pricing cards.

Highlight one recommended package only when the business confirms which package should be promoted.

Never invent actual prices or membership benefits.

### Section 9: Studio Gallery

Create an immersive visual gallery.

Requirements:

- Asymmetric grid or masonry layout.
- Large photography.
- Mixed image proportions.
- Hover image zoom.
- Image lightbox.
- Keyboard-accessible close behavior.
- Smooth transitions.

Use images showing:

- Boutique fitness studio interiors.
- Pilates or yoga sessions.
- Functional training.
- Personal coaching.
- Studio equipment.
- Community workouts.

### Section 10: Member Stories

Heading:
"Real People. Meaningful Progress."

Create a testimonial section with:

- Member photograph, if available.
- Name.
- Testimonial.
- Fitness journey.

Use a clean editorial slider or horizontally scrolling testimonial layout.

Only use genuine testimonials with permission. Use clearly identified sample placeholders during development.

### Section 11: Final CTA

Create a visually striking section using a full-width studio image.

Headline:
"Your Next Chapter Starts Here."

Description:
"Make space for movement, strength, and a healthier relationship with fitness."

CTA:
"Book Your First Session"

Use Deep Forest Green as the background with warm typography.

### Section 12: Contact and Location

Create a clean contact section.

Include:

- Studio address.
- Phone number.
- WhatsApp.
- Email.
- Opening hours.
- Google Maps embed.
- Instagram and other social links.

Add a functional enquiry form with:

- Full name.
- Email.
- Phone.
- Preferred class.
- Preferred date.
- Message.

Include form validation, loading state, success state, and error state.

Connect the form to an environment-configured API endpoint if available.

Never claim a form submission succeeded without an actual successful response.

### Section 13: Footer

Include:

- Brand logo.
- Short studio introduction.
- Navigation links.
- Classes.
- Contact information.
- Social links.
- Newsletter or enquiry CTA, if supported.
- Copyright.

Keep the footer elegant and minimal.

---

## 4. Animation and interaction system

Animations are a major part of this website's experience.

Use animations tastefully. The result should feel premium, smooth, and intentional.

### Required libraries

Use:

- Framer Motion for component animations and transitions.
- GSAP with ScrollTrigger for advanced scroll-based animation.
- Lenis for smooth scrolling.
- Lucide React for icons.

Install dependencies if missing.

Do not introduce duplicate animation systems unnecessarily.

### Hero animation

On initial page load:

1. Eyebrow fades in.
2. Heading reveals line by line.
3. Description moves upward and fades in.
4. CTA buttons appear with a slight stagger.
5. Hero image reveals with a smooth mask or clip-path animation.
6. Scroll indicator appears last.

### Scroll animations

Implement:

- Section heading reveal.
- Staggered class image reveals.
- Image parallax.
- Text fade and slide transitions.
- Gallery reveal.
- Trainer profile entrance animations.
- Subtle scale transitions.

### Interaction animations

Implement:

- Animated navigation underline.
- Magnetic-style CTA hover, without making buttons difficult to use.
- Smooth image zoom.
- Button arrow movement.
- Animated mobile menu.
- Smooth lightbox transitions.
- Interactive schedule tabs.
- Membership card hover effects.

### Motion guidelines

- Prefer smooth easing.
- Avoid excessive bouncing.
- Avoid animations that delay access to content.
- Respect prefers-reduced-motion.
- Keep mobile animations lightweight.
- Avoid scroll-jacking.
- Prevent layout shifts.
- Clean up GSAP ScrollTriggers when components unmount.

Use CSS transitions for simple hover effects instead of adding unnecessary JavaScript animation.

---

## 5. Responsive design

The website must work exceptionally well on:

- 1440px desktop.
- 1280px laptop.
- 1024px tablet landscape.
- 768px tablet.
- 390px mobile.
- 375px mobile.
- 320px small mobile.

Mobile requirements:

- Elegant mobile navigation.
- Readable typography.
- Proper image cropping.
- No horizontal overflow.
- Touch-friendly controls.
- Simplified animation where necessary.
- Easy-to-access booking CTA.
- Schedule that works without horizontal overflow.

Do not simply shrink the desktop layout. Design the mobile experience intentionally.

---

## 6. Photography and assets

Photography is critical to the brand identity.

Use high-quality, realistic imagery with a consistent warm editorial aesthetic.

Preferred visual subjects:

- Sunlit boutique fitness interiors.
- Pilates and yoga environments.
- Trainers coaching individual members.
- Functional movement.
- Small group workouts.
- Natural materials and studio details.
- Wellness-oriented lifestyle imagery.

Avoid:

- Bodybuilding competition photographs.
- Aggressive gym advertisements.
- Overly saturated images.
- Inconsistent photography styles.
- Watermarked stock imagery.

Use reliable image sources and ensure image licensing is appropriate for commercial use.

Prefer downloaded, approved assets stored locally in the public directory.

Use Next.js Image where appropriate.

Configure remote image domains only when necessary.

---

## 7. Architecture and maintainability

Adapt to the existing project architecture.

If the project is relatively new, use a clean structure such as:

src/
app/
layout.jsx
page.jsx
globals.css
components/
layout/
Navbar.jsx
Footer.jsx
MobileMenu.jsx
sections/
Hero.jsx
StudioIntro.jsx
Classes.jsx
Experience.jsx
Trainers.jsx
Schedule.jsx
Membership.jsx
Gallery.jsx
Testimonials.jsx
FinalCTA.jsx
Contact.jsx
ui/
Button.jsx
SectionHeading.jsx
Reveal.jsx
ImageLightbox.jsx
EnquiryForm.jsx
data/
siteData.js
classes.js
trainers.js
schedule.js
memberships.js
testimonials.js
hooks/
lib/
animations.js
public/
images/
hero/
studio/
classes/
trainers/
gallery/
logo/

Use reusable components and centralized business data.

Keep content separate from presentation.

Use CSS Modules, SCSS, or the styling approach already present in the project. Do not unnecessarily introduce a new CSS framework.

Avoid:

- Monolithic page components.
- Duplicated markup.
- Hardcoded business information throughout components.
- Unnecessary dependencies.
- Unused code.
- Console errors.

---

## 8. Business information and placeholders

Create a centralized editable configuration for:

- Studio name.
- Logo.
- Website URL.
- Address.
- Phone.
- WhatsApp.
- Email.
- Opening hours.
- Social profiles.
- Google Maps URL.
- Enquiry endpoint.
- Class information.
- Trainer information.
- Schedule.
- Membership pricing.

Any unverified information must be represented as an editable placeholder.

Do not invent:

- Studio address.
- Contact details.
- Trainer qualifications.
- Membership prices.
- Class schedules.
- Testimonials.
- Member transformation statistics.
- Awards or certifications.

Make it easy for the studio owner to replace placeholder content.

---

## 9. SEO, accessibility, and performance

Implement:

- SEO title and meta description.
- Open Graph metadata.
- Semantic HTML.
- Descriptive image alt text.
- Proper heading hierarchy.
- Keyboard-accessible navigation.
- Accessible forms and validation messages.
- Appropriate contrast.
- Lazy loading for below-the-fold images.
- Optimized image sizes.
- Reduced-motion support.
- Good Core Web Vitals.

Ensure that animations do not compromise accessibility or performance.

---

## 10. Development and quality assurance

Follow this workflow:

1. Inspect the existing project.
2. Establish the visual design system.
3. Prepare the component architecture.
4. Build the complete page sections.
5. Add responsive layouts.
6. Add animations and interactions.
7. Integrate images and business data.
8. Implement form validation.
9. Test all navigation and CTA interactions.
10. Test mobile and desktop layouts.
11. Run linting and production build.
12. Fix all errors and polish the final result.

Do not stop after creating the hero section.

Do not deliver a static mockup.

Do not leave buttons that appear interactive but do nothing.

Every interaction must work or be clearly identified as a placeholder awaiting business integration.

---

## Final creative direction

The final result should look like a website created by a premium digital design agency for a boutique fitness brand.

Prioritize:

1. Visual storytelling.
2. Premium typography.
3. Beautiful photography.
4. Editorial layouts.
5. Smooth motion.
6. Strong conversion design.
7. Responsive excellence.
8. Maintainable production-ready code.

The website should make visitors feel that they are discovering an exclusive fitness experience, not just another place to exercise.

**Build the complete website now. Make thoughtful design decisions independently and do not stop at a plan or explanation.**
