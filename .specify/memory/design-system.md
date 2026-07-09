## Design System: Bluefin Lawn and Outdoor Solutions

### Pattern
- **Name:** Conversion + Feature-Rich
- **CTA Placement:** Above fold
- **Sections:** Hero > Features > CTA

### Style
- **Name:** Minimalism & Swiss Style
- **Mode Support:** Light ✓ Full | Dark ✓ Full
- **Keywords:** Clean, simple, spacious, functional, white space, high contrast, geometric, sans-serif, grid-based, essential
- **Best For:** Enterprise apps, dashboards, documentation sites, SaaS platforms, professional tools
- **Performance:** ⚡ Excellent | **Accessibility:** ✓ WCAG AAA

### Colors
| Role           | Hex         | CSS Variable              |
|----------------|-------------|---------------------------|
| Primary        | `#1A3C2A`   | `--color-primary`          |
| On Primary     | `#FFFFFF`   | `--color-on-primary`       |
| Secondary      | `#2D6A4F`   | `--color-secondary`        |
| Accent/CTA     | `#D4A017`   | `--color-accent`           |
| Background     | `#FFF7ED`   | `--color-background`       |
| Foreground     | `#0F172A`   | `--color-foreground`       |
| Muted          | `#F5F9F6`   | `--color-muted`            |
| Border         | `#E2EDE6`   | `--color-border`           |
| Destructive    | `#DC2626`   | `--color-destructive`      |
| Ring           | `#1A3C2A`   | `--color-ring`             |

*Notes: Constitution-confirmed brand colors. Forest green primary reflects outdoor and lawn care identity. Gold amber accent creates premium feel matching Jonathan's 5-star reputation. Warm white background adopted from UI/UX Pro Max output for organic feel.*

### Typography
- **Heading:** Poppins
- **Body:** Open Sans
- **Mood:** modern, professional, clean, corporate, friendly, approachable
- **Best For:** SaaS, corporate sites, business apps, startups, professional services
- **Google Fonts:** https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap
- **CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap');
```

### Key Effects
Subtle hover (200-250ms), smooth transitions, sharp shadows if any, clear type hierarchy, fast loading

### Avoid (Anti-patterns)
- No map
- Hidden reviews

### Pre-Delivery Checklist
- [ ] No emojis as icons (use SVG: Heroicons/Lucide)
- [ ] cursor-pointer on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard nav
- [ ] prefers-reduced-motion respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px


============================================================
✅ Design system persisted to design-system/bluefin-lawn-and-outdoor-solutions/
   📄 design-system/bluefin-lawn-and-outdoor-solutions/MASTER.md (Global Source of Truth)

📖 Usage: When building a page, check design-system/bluefin-lawn-and-outdoor-solutions/pages/[page].md first.
   If exists, its rules override MASTER.md. Otherwise, use MASTER.md.
============================================================
