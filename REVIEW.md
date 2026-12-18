# Aurora Tech review

![Desktop preview](assets/images/share.jpg)

## Run locally

1. Download the feature/portfolio-redesign branch ZIP and unzip it, or check out the branch in your existing clone with `git switch feature/portfolio-redesign`.
2. Open Terminal in the folder with index.html and run `python3 -m http.server 8000 --bind 127.0.0.1`.
3. Visit http://127.0.0.1:8000/ in your browser. Internet access enables fonts and motion libraries. Stop with Ctrl+C.

## Files in reading order

1. index.html holds the content, navigation, project illustrations, contact links and sharing tags.
2. aurora.css controls layout, typography, the static halo, sticky project heading and phone menu.
3. motion.js controls the menu, motion setting, whole phrases, headline, counters, Lenis and GSAP ScrollTrigger.
4. glass.js loads Three.js on eligible desktops. The shader lights a curved tube around the portrait. Rendering pauses outside the viewport.
5. assets/images/portrait.webp is an optimized copy of the existing photo. The original JPEG remains available. assets/images/share.jpg is the preview and mark.svg is the favicon.

## Before and after

| Before | Aurora Tech |
| --- | --- |
| Gold photo border | Interactive glass ribbon with a static mobile halo |
| Partial typing above the buttons | Whole phrases with a short fade |
| About link opened the hero | About opens the biography |
| Numbers 01, 04, 03, 08 | Sections 01 through 04 |
| Text cards | Illustrated previews with original project links |

## QA checklist

Local Chromium checks during development covered the menu and project anchor at 320, 390, 768 and 1440 CSS pixels, the static fallback, desktop WebGL and Lenis. Complete the release checks below on the final build.

- [ ] Check iPhone Safari, Android Chrome, tablet portrait and landscape, macOS Safari, Chrome, Firefox and Edge. Check zoom at 200% and no sideways scrolling.
- [ ] Use Tab, Shift+Tab, Enter and Escape. Check skip link, visible focus, mobile menu, motion toggle and every destination.
- [ ] Check text contrast against WCAG AA, heading order and accessible link names. Listen to the headline with VoiceOver.
- [ ] Enable reduced motion before loading. Confirm no 3D, count-up, cursor glow or rotating phrases. Check Motion off persists after reload.
- [ ] Try slow 4G, block CDN requests, disable WebGL and test mobile fallback. Check portrait, full headline, project illustrations and access to all sections.
- [ ] Open each project, three certificates, email, LinkedIn and GitHub. Verify social preview after release.
- [ ] Check the console. Record a Performance trace with the hero visible and off screen. Check the 60 fps target on supported desktops.
- [ ] Run Lighthouse on mobile and desktop. Record Performance, Accessibility, Best Practices and SEO, targeting 90+ each.

## Publish after approval

Only Aysu approves a merge. Review the branch locally, then merge the approved PR into main on GitHub. Check Actions for the Pages deployment. Recheck the live site at https://aysuismayil.github.io/ after deployment. No build command is needed.

## Copy decision

The existing site mentions Chapter 1 and 35 questions. The study repository now lists Chapters 1 and 2. The original site copy is retained for review.

**DRAFT — please confirm**

I built a free ISTQB CTFL study site with lessons, quizzes and answer explanations. I share study materials and write test cases for the site. We added Google sign-in and Supabase sync so learners can pick up on another device.
