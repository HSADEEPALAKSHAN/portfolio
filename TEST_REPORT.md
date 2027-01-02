# Test results

Local headless Chrome via Playwright intercepted /portfolio/ requests and served local files. External assets including Google Fonts were blocked. The final run recorded no page exceptions.

- Before and after, document width matched the viewport at 320, 360, 375, 390, 412, 480, 768, 1024, 1280, 1440, 1920 and 2560 px. This check cannot rule out every clipped element.
- At 390 px the mobile menu opened. Theme switching, seven categories and empty searches were exercised. Counts were 15 design collections, 8 cases, 12 web, 9 mobile, 9 electronics, 2 video and 4 photo collections.
- Enter opened the image viewer. Right arrow and Escape were exercised. Both dialogs closed. The All-in-One Tools query opened the correct project.
- A logo service prefilled the subject. An incomplete form failed validation. Simulated acceptance displayed confirmation. No submission reached Formspree.
- Media kit and Studio loaded at 390 px. The unchanged CV has a PDF signature. The sitemap and canonical URLs were inspected.
- Mobile screenshots were reviewed. An inherited dialog title color was made explicit after capture. Before and after screenshots at 375 and 1280 px are supplied separately.

Remaining checks include Firefox, WebKit, actual devices, axe, screen readers, zoom, all outbound links and downloads, every gallery image, touch gestures, slider behavior, history traversal, Studio import round trips, form failures and live delivery. No WCAG certification is claimed.
