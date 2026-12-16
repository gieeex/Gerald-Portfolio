# Gerald Portfolio

Responsive multi-page developer & graphic designer portfolio built with semantic HTML5, CSS3, and modular vanilla JavaScript, inspired by and improved from the *Portfolio for Developers (Community)* Figma theme.

## Pages Included
- `index.html` — Home (Hero, highlights, featured projects, about & skills snapshot, certifications & experience teaser, CTA)
- `about.html` — About (Personal background, working-student mindset, principles)
- `skills.html` — Skills (Capability chips & categorized proficiency meters)
- `projects.html` — Projects (Filterable portfolio grid + quick case-summary modal)
- `certifications.html` — Certifications (Filterable credential cards ready for issuer links)
- `experience.html` — Experience (Timeline + McDonald's Service Crew highlight)
- `contact.html` — Contact (Validated form, copy-email button, availability info)

## Customization Guide
1. **Global Name, Email, Socials & Nav**: Edit `window.PORTFOLIO_CONFIG` in `assets/js/components.js`.
2. **Photos**: Place your real portraits in `assets/images/` and update the `src` attributes in `index.html` and `about.html`.
3. **Each Page**: Update the content directly in the corresponding `.html` file whenever you're ready.

## Opening in VS Code & Publishing to GitHub
This folder (`D:\xampp\htdocs\Gerald-Portfolio\Gerald-Portfolio`) is already connected to your GitHub remote (`origin`: `https://github.com/gieeex/Gerald-Portfolio.git`).

```bash
# Open in VS Code
code .

# Preview with XAMPP (if Apache is running)
# http://localhost/Gerald-Portfolio/Gerald-Portfolio/

# Commit and push to GitHub when ready
git add .
git commit -m "Build multi-page developer portfolio"
git push origin main
```
