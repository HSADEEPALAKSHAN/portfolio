/* ==========================================================================
   Sadeepa Lakshan — Portfolio Application Logic
   Preserves all projects, galleries, case studies, comparisons & local CMS
   ========================================================================== */

'use strict';

// Inline crisp SVG icons (zero external icon font dependency)
const ICONS = {
  sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',
  close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  arrowRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  palette: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
  video: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 9 15 12 10 15 10 9"/></svg>',
  code: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  rocket: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  compare: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
  zoomIn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
  zoomOut: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
  youtube: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>',
  telegram: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  whatsapp: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  linkedin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  github: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
  globe: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
};

const SOCIAL_ICON_MAP = {
  YouTube: ICONS.youtube,
  Telegram: ICONS.telegram,
  WhatsApp: ICONS.whatsapp,
  LinkedIn: ICONS.linkedin,
  GitHub: ICONS.github,
  Blog: ICONS.globe
};

// ==========================================================================
// Complete Portfolio Data (all original entries & filenames preserved)
// ==========================================================================
const defaultData = {
  name: 'Sadeepa Lakshan',
  title: 'Creative Developer & Visual Designer',
  tagline: 'I design brand identities, edit videos and build web and mobile apps in Sri Lanka.',
  availability: 'Available for freelance',
  profileImage: 'sadeepa-profile.png',
  bio: [
    "I’m Sadeepa Lakshan. I started with graphic design in 2021 and picked up video editing a year later.",
    'On Sadeepa Tech, I use both skills to explain the electronics and software I build, from Arduino circuits to web interfaces.',
    'FocusOS brings those interests together. A physical ESP32 desk clock tracks focus sessions, and its companion app turns them into a study history.'
  ],
  stats: [
    ['Projects', '45+'],
    ['Clients', '15+'],
    ['Skills', '5+'],
    ['YouTube', '100+ videos']
  ],
  skills: [
    ['Graphic Design', 'Photoshop • Illustrator • Canva', 92, 'palette'],
    ['Video Editing', 'Premiere Pro • After Effects • CapCut', 88, 'video'],
    ['Frontend Development', 'HTML • CSS • JavaScript • React', 90, 'code'],
    ['Mobile App Development', 'Android APK • PWA • Chart.js • Offline AI', 88, 'code'],
    ['Arduino & ESP32 IoT', 'C++ • WebSockets • ESP-NOW • BLE', 90, 'rocket']
  ],
  projects: [
    // [title, shortDesc, category, tools, cover, fullDesc, gallery, liveUrl]
    [
      'All-in-One Tools',
      'A practical all-in-one tools website that brings useful everyday utilities into one clean, easy-to-use place.',
      'Frontend Web Development',
      'HTML • CSS • JavaScript • Web Tools',
      'all-in-one-tools-preview.png',
      'Designed and built a streamlined tools hub with a clear interface that helps visitors access useful web utilities quickly. The project focuses on simple navigation, responsive layout and a polished digital experience.',
      'all-in-one-tools-preview.png',
      'https://sadeepas.github.io/ALL-IN-ONE-TOOLS/'
    ],
    [
      'Sadeepa Tech Landing Page',
      "A responsive technology landing page introducing Sadeepa Tech with a clear, modern digital presence.",
      'Frontend Web Development',
      'HTML • CSS • JavaScript',
      'sadeepa-tech-landing-preview.png',
      "A polished landing page for Sadeepa Tech, designed to showcase the channel's technology-focused identity. The layout combines an engaging hero area, clear calls to action and responsive presentation for visitors across desktop and mobile devices.",
      'sadeepa-tech-landing-preview.png',
      'https://sadeepatech.github.io/SADEEPA-TECH-landing-page/'
    ],
    [
      'Sadeepa Tech Blog',
      'A technology blog sharing practical guides, tutorials and creative insights for learners and makers.',
      'Frontend Web Development',
      'Blogger • Technology • Tutorials',
      'sadeepa-tech-channel-logo.jpg',
      'Sadeepa Tech Blog is a place for technology tutorials, practical guides and creative learning resources. It extends the Sadeepa Tech ecosystem with useful written content for students, creators and tech enthusiasts.',
      'sadeepa-tech-channel-logo.jpg',
      'https://sadeepatech.blogspot.com/'
    ],
    [
      'Science Day Innovative Website',
      'An interactive Science Day experience built to present innovation, discovery and student creativity.',
      'Frontend Web Development',
      'HTML • CSS • JavaScript',
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85',
      'A science-focused event website that turns Science Day content into a clear, engaging online experience. It uses a modern visual direction to highlight innovation, exploration and educational activities for students and visitors.',
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85',
      'https://sdeepalakshan45-cyber.github.io/science-day-innovative-/'
    ],
    [
      'Science Day Mathematics Website',
      'A mathematics-themed Science Day website that makes learning and event information more engaging.',
      'Frontend Web Development',
      'HTML • CSS • JavaScript',
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=85',
      'A dedicated mathematics website created for Science Day. The responsive interface presents maths-related content in an approachable way, combining an educational purpose with a clean, modern web design.',
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=85',
      'https://lakshansadee928-sketch.github.io/science-day-maths-website/'
    ],
    [
      'Sadeepa Tech — YouTube Channel',
      'Technology tutorials and practical builds for creators, students and DIY makers.',
      'Video Editing',
      'Channel Branding • Tech Content • Video Editing',
      'sadeepa-tech-channel-logo.jpg',
      'Sadeepa Tech is a technology channel for tech enthusiasts, engineering and computer science students, DIY makers, and beginner-to-intermediate developers. The channel covers step-by-step ESP32 and Arduino projects, sensors, displays and relay modules; modern web-development guides with HTML, Tailwind CSS and JavaScript; PC hardware reviews and comparisons; plus software reviews, unboxings and clear tech explanations.',
      'sadeepa-tech-channel-logo.jpg',
      'https://www.youtube.com/@sadeepatech'
    ],
    [
      'Epic Cut Trailers — YouTube Channel',
      'High-energy cinematic edits, trailers and promotional cuts for movie fans.',
      'Video Editing',
      'Trailer Editing • Cinematic Cuts • Sound Design',
      'epic-cut-trailers-logo.png',
      'Epic Cut Trailers delivers high-energy movie and TV teasers, concept and fan trailers, AI-generated creative trailers, fictional movie promos and custom cinematic edits. Built for movie buffs and viewers who enjoy quick updates on new and upcoming releases, each cut focuses on dramatic pacing, highlight moments and sound-design-led storytelling.',
      'epic-cut-trailers-logo.png',
      'https://www.youtube.com/@EpicCutTrailers/videos'
    ],
    [
      'Modern Minimalist & Luxury Brand Identity Suite',
      'Premium minimalist identities for tech, luxury, creative and e-commerce brands, designed for clarity at every scale.',
      'Logo Design',
      'Adobe Illustrator • Vector Design • Brand Strategy',
      'photo.png',
      '',
      'photo.png',
      ''
    ],
    [
      'Minimalist & Modern Corporate Logo Design',
      'A scalable identity collection balancing corporate authority, creative expression and modern visual appeal.',
      'Logo Design',
      'Adobe Illustrator • Vector Design • Typography',
      'photo2.png',
      '',
      'photo2.png',
      ''
    ],
    [
      'Modern Minimalist Logo & Brand Identity Design',
      'A diverse collection of clean, timeless brand marks made to feel premium in both dark and light applications.',
      'Logo Design',
      'Adobe Illustrator • Logo Design • Brand Identity',
      'photo3.png',
      '',
      'photo3.png',
      ''
    ],
    [
      'MrBeast-Style CTR-Boosting YouTube Thumbnail',
      'A high-energy challenge thumbnail designed to communicate huge stakes, scale and excitement in a single glance.',
      'YouTube Thumbnail Design',
      'Photoshop • Photo Manipulation • Color Grading',
      'thumbnail1.png',
      '',
      'thumbnail1.png',
      ''
    ],
    [
      'High-Click AI Tech YouTube Thumbnail Design',
      'A striking AI and productivity thumbnail built for clarity, branding and maximum click-through rate.',
      'YouTube Thumbnail Design',
      'Photoshop • Typography • Photo Manipulation',
      'thumbnail2.png',
      '',
      'thumbnail2.png',
      ''
    ],
    [
      'High-Click Tech Unboxing YouTube Thumbnail',
      'A bold OnePlus Nord 4 unboxing thumbnail that balances product specifications with a high-energy curiosity hook.',
      'YouTube Thumbnail Design',
      'Photoshop • Product Compositing • Color Grading',
      'thumbnail3.png',
      '',
      'thumbnail3.png',
      ''
    ],
    [
      'High-CTR Finance YouTube Thumbnail Design',
      'A cinematic personal-finance thumbnail designed to make wealth-building content feel immediate, clear and aspirational.',
      'YouTube Thumbnail Design',
      'Photoshop • Visual Storytelling • Typography',
      'thumbnail4.png',
      '',
      'thumbnail4.png',
      ''
    ],
    [
      'High-CTR Gaming YouTube Thumbnail Designs',
      'An action-packed PUBG thumbnail optimized for gaming-video clicks with explosive energy and clear mobile-first text hierarchy.',
      'YouTube Thumbnail Design',
      'Photoshop • Gaming Art • Photo Manipulation',
      'thumbnail5.png',
      '',
      'thumbnail5.png',
      ''
    ],
    // --- Application Design & Blogger ---
    [
      'Ultra-Modern Glassmorphism Blogger Template',
      'A sleek, animated, fully responsive Blogger/Blogspot XML template with Glassmorphism UI, Bento Grid layout, and dark/light theme.',
      'Frontend Web Development',
      'Blogger XML • Glassmorphism • Bento Grid • Vanilla JS',
      'blogger-template.webp',
      'A premium Blogger/Blogspot template engineered with Glassmorphism aesthetics, a masonry-style Bento Grid feed, smart sticky header, reading progress bar, skeleton loading, parallax hero posts, and built-in JSON-LD Schema.org SEO with zero jQuery dependencies.',
      'blogger-template.webp',
      'https://github.com/sadeepas/-Ultra-Modern-Glassmorphism-Blogger-Template'
    ],
    [
      'AI Blog Post Beautifier — Article Studio',
      'An AI-assisted Blogger article designer that transforms raw drafts into richly formatted, responsive HTML blog posts.',
      'Frontend Web Development',
      'HTML5 • Tailwind CSS • AI Formatting • Blog Design',
      'blogger-article-ai.webp',
      'Built to streamline publishing on Blogger and custom blogs, AI Blog Post Beautifier converts plain article drafts into structured, visually engaging layouts with styled callouts, copy-ready rich text/HTML export, and instant live preview.',
      'blogger-article-ai.webp',
      ''
    ],
    [
      'SADEEPA TECH Email Outreach Studio',
      'Interactive email body design studio for crafting high-converting YouTube thumbnail outreach emails with live desktop/mobile preview.',
      'Frontend Web Development',
      'Email HTML • Responsive Design • Outreach Studio',
      'email-outreach.webp',
      'A dedicated HTML email body design & outreach studio supporting YouTube Obsidian and Clean Bright themes, Google Drive image link auto-conversion, live desktop/mobile email preview, and one-click Gmail/Outlook rich copy or raw HTML export.',
      'email-outreach.webp',
      ''
    ],
    [
      'Image Studio Pro — Compressor Toolkit',
      '100% client-side browser image compressor, resizer, cropper, watermarker, and format converter with zero server uploads.',
      'Frontend Web Development',
      'HTML5 Canvas • JavaScript • JSZip • Privacy-First',
      'image-compressor.webp',
      'An all-in-one browser image optimization studio featuring batch compression, target file size control, EXIF stripping, social media presets, geometric transforms, and ZIP bundling—processing everything locally for complete privacy.',
      'image-compressor.webp',
      'https://github.com/sadeepas/Web-Image-Compressor-Toolkit'
    ],
    [
      'AI Background Changer',
      'Client-side web application using Gemini Flash to replace and reimagine image backgrounds from natural language prompts.',
      'Frontend Web Development',
      'HTML5 • Gemini AI • Image Editing • JavaScript',
      'ai-bg-changer.webp',
      'A clean, intuitive web tool enabling creators to upload product or portrait photos and describe a new scene background using generative AI prompts right from the browser.',
      'ai-bg-changer.webp',
      'https://github.com/sadeepas/ai-background-changer'
    ],
    [
      'Magic AI Eraser — Watermark Remover',
      'Browser-based canvas studio powered by Fabric.js for brushing out unwanted watermarks and batch-exporting clean images.',
      'Frontend Web Development',
      'Fabric.js • Canvas • JSZip • Web Tool',
      'watermark-eraser.webp',
      'An interactive HTML5 canvas retouching application allowing multi-file queuing, adjustable brush masking, instant undo/reset, and batch ZIP download for cleaned assets.',
      'watermark-eraser.webp',
      ''
    ],
    [
      'Nexus Home OS v6.0 — Smart Home UI',
      'Futuristic smart environment dashboard with climate telemetry, energy analytics, scene presets, and voice assistant UI.',
      'Frontend Web Development',
      'Tailwind CSS • Chart.js • Space Grotesk • Dashboard UI',
      'nexus-smarthome.webp',
      'A modern smart-home control center interface showcasing room climate cards, live wattage tracking, lighting controls, security status, and scene presets (Morning, Leaving, Cinema, Sleep).',
      'nexus-smarthome.webp',
      ''
    ],
    // --- Mobile Applications (Android APKs & PWAs) ---
    [
      'FocusOS 15.0 — Companion Mobile App',
      'Android APK & web command center that syncs with the ESP32-C3 Focus Clock for Pomodoro analytics, goals, and AI coaching.',
      'Mobile Applications',
      'Android APK • PWA • ESP32 Sync • Analytics',
      'focusos-app.webp',
      'FocusOS 15.0 pairs seamlessly with the ESP32-C3 Focus Master hardware clock over Wi-Fi. It tracks focus/rest streaks, study timelines, XP rank levels, daily goals, CSV/JSON/PDF exports, and includes an AI assistant proxy.',
      'focusos-app.webp | focus-ui-render.webp | focus-ui-screens-1.webp | focus-hw-01.webp',
      ''
    ],
    [
      'KitchenAI V12.3 — Smart Cooking OS',
      'Offline-first AI kitchen management Android app with OCR receipt scanning, pantry stock alerts, budget forecasting, and voice cook mode.',
      'Mobile Applications',
      'Android APK • OCR • Voice Cook Mode • Chart.js',
      'kitchenai-v12.webp',
      'Built as an all-in-one smart kitchen operating system tailored for Sri Lankan households and global users. Features pantry inventory tracking, grocery bill OCR scanning, AI recipe generation, market price comparisons, and hands-free Cook Mode.',
      'kitchenai-v12.webp | kitchenai-mobile.webp',
      'https://github.com/sadeepas/Smart-Kitchen-AI-Ultimate-V10.5-'
    ],
    [
      'Smart Kitchen — Mobile Edition',
      'Streamlined mobile-first cooking & pantry companion packaged as an Android APK with guided onboarding and quick shopping lists.',
      'Mobile Applications',
      'Android APK • Tesseract OCR • jsPDF • Tailwind',
      'kitchenai-mobile.webp',
      'A fast, lightweight mobile edition of Smart Kitchen optimized for touchscreens, supporting family dietary profiles, instant recipe discovery, and PDF grocery reports.',
      'kitchenai-mobile.webp',
      ''
    ],
    [
      'AuraGold 2.0 — Gold Price & AI Forecast',
      'Android app & analytics dashboard tracking CBSL/market 18K–24K gold prices with 7-day statistical AI forecasting.',
      'Mobile Applications',
      'Android APK • Chart.js • PapaParse • Forecasting',
      'auragold.webp',
      'AuraGold 2.0 analyzes 2,000+ days of Sri Lankan gold market history, calculates 24K/22K/21K/18K pawn values, visualizes 30-day trends, and generates statistical 7-day risk & price forecasts with PDF export.',
      'auragold.webp',
      ''
    ],
    [
      'FinTrack Pro — LKR Finance Tracker',
      'Modern Sri Lankan Rupee (LKR) personal finance Android app for net worth tracking, expense categories, and PDF statements.',
      'Mobile Applications',
      'Android APK • LKR Finance • jsPDF • Analytics',
      'fintrack-pro.webp',
      'FinTrack Pro brings clean financial clarity with real-time net worth cards, income vs. expense vs. savings breakdowns, interactive trend charts, dark/light theme support, and instant PDF statement generation.',
      'fintrack-pro.webp',
      ''
    ],
    [
      'NutriTrack 6.0 — AI Meal Matrix',
      'Bilingual (English/Sinhala) nutrition & meal tracking Android app with Sri Lankan curry auto-ingredients and macro diagnostics.',
      'Mobile Applications',
      'Android APK • Bilingual EN/SI • Macro Analytics • Eco-Score',
      'nutritrack.webp',
      'NutriTrack 6.0 features a bilingual English/Sinhala food ingredient matrix, smart autocomplete, automatic Sri Lankan curry spice scaling, timeline editing, predictive nutrition trends, and PNG/CSV/PDF reporting.',
      'nutritrack.webp',
      'https://github.com/sadeepas/NutriTrack-AI-Matrix-'
    ],
    [
      'Nexus Zenith 3.0 — Mission Task OS',
      'Sci-fi Glassmorphism task & habit operating system packaged for Android with critical mission filters and focus-hour tracking.',
      'Mobile Applications',
      'Android APK • Glassmorphism • Task OS • Gamified',
      'nexus-zenith.webp',
      'Nexus Zenith 3.0 transforms daily to-do lists into tactical missions with priority levels, sub-step checklists, Markdown strategic notes, focus hour metrics, and shareable snapshot exports.',
      'nexus-zenith.webp',
      'https://github.com/sadeepas/-Nexus-Zenith-task-management'
    ],
    [
      'EduTrack 1.5 — Class Fee Manager',
      'Student & educator Android app for tracking tuition classes, monthly fee payments, calendars, and PDF/JSON backups.',
      'Mobile Applications',
      'Android APK • Fee Analytics • Chart.js • jsPDF',
      'edutrack.webp',
      'EduTrack 1.5 helps students, parents, and tutors track active classes, monthly and annual spending in LKR, payment calendars, and printable fee histories.',
      'edutrack.webp',
      'https://github.com/sadeepas/EduTrack-Modern-Class-Fee-Manager'
    ],
    [
      'Collagify 2.0 — Photo Collage Studio',
      'Feature-rich mobile & web photo collage maker Android app with multi-ratio canvases, custom frames, filters, and HD export.',
      'Mobile Applications',
      'Android APK • Canvas Studio • Photo Layouts',
      'collagify.webp',
      'Collagify 2.0 lets users arrange high-resolution photos into 1:1, 4:5, 9:16, and 16:9 templates with drag-to-reposition frames, typography overlays, filters, and instant collage rendering.',
      'collagify.webp | collagify-sample-1.webp | collagify-sample-2.webp',
      ''
    ],
    // --- Arduino & ESP32 Electronics Projects ---
    [
      'ESP32 Smart Car & Project Phoenix (2WD)',
      'WiFi & WebSocket-controlled ESP32/ESP32-C3 robot cars with ultrasonic autopilot, LED patterns, battery telemetry, and OTA updates.',
      'Arduino & ESP32',
      'ESP32-C3 • L298N • HC-SR04 • WebSockets • OTA',
      'car-photo-07.webp',
      'Combines my custom ESP32 Smart Car Controller and Project Phoenix (ESP32-C3 SuperMini 2WD). Features dual virtual joysticks, a 1.5s dead-man safety watchdog, ultrasonic obstacle avoidance, predefined movement patterns (Square, ZigZag, Spin, Circle), 4-LED police/chase effects, battery ADC monitoring, NVS Wi-Fi persistence, and wireless browser OTA firmware updates.',
      'car-photo-07.webp | car-photo-01.webp | car-photo-02.webp | car-photo-03.webp | car-photo-04.webp | car-photo-05.webp | car-photo-06.webp | car-photo-08.webp | car-photo-09.webp | car-photo-10.webp | car-photo-11.webp | diag-esp32-car.webp | esp32-c3-pinout.webp',
      'https://github.com/sadeepas/ESP32-Smart-Car-Controller'
    ],
    [
      'FocusOS / Focus Master Hardware Clock',
      'ESP32-C3 SuperMini smart desk clock with ST7735 color TFT, tactile navigation, buzzer alarms, and full FocusOS app sync.',
      'Arduino & ESP32',
      'ESP32-C3 • ST7735 TFT • SPI • NTP • C++',
      'focus-ui-render.webp',
      'A physical productivity desk device running custom FocusOS v11.2 firmware on an ESP32-C3 SuperMini with a 1.8" ST7735 TFT display (plus SSD1306 OLED variant). Features Focus/Rest Pomodoro rings, 3-button tactile navigation, buzzer alarms, NVS session logging, and Wi-Fi sync with the FocusOS 15.0 Android companion app.',
      'focus-ui-render.webp | focus-hw-06.webp | focus-hw-03.webp | focus-hw-01.webp | focus-hw-02.webp | focus-hw-04.webp | focus-hw-05.webp | focus-hw-07.webp | focus-hw-08.webp | focus-ui-screens-1.webp | focus-ui-screens-2.webp | focus-concept-menu.webp | focus-concept-timeline.webp | diag-focus-clock.webp | esp32-c3-pinout.webp | focusos-app.webp',
      ''
    ],
    [
      'YETI — ESP32-C3 Desktop Robot Buddy',
      'Tiny OLED desk pet with animated RoboEyes, moods, weather ticker, persistent emotional memory, sass, and Wi-Fi WebUI.',
      'Arduino & ESP32',
      'ESP32-C3 • SSD1306 OLED • RoboEyes • WebUI',
      'yeti-dashboard.webp',
      'YETI (v1.7.4) is an expressive desktop companion powered by an ESP32-C3 SuperMini and 128x64 I2C OLED display. Using FluxGarage RoboEyes, it reacts to motion, displays weather/time tickers, maintains persistent emotional memory and grudge levels in flash, and serves a mobile-friendly WebUI + offline simulator.',
      'yeti-dashboard.webp | diag-yeti-pet.webp | esp32-c3-pinout.webp',
      ''
    ],
    [
      'Arduino Smart Hand-Following Robot',
      'Autonomous C++ Arduino rover using dual IR sensors, an HC-SR04 ultrasonic sensor, and an SG90 servo head to track hands safely.',
      'Arduino & ESP32',
      'Arduino Uno • C++ OOP • HC-SR04 • IR • SG90 Servo',
      'diag-human-robot.webp',
      'Built with object-oriented Arduino C++ (`class Robot`), this autonomous rover detects left/right hand movement via dual IR proximity sensors on A0/A1, sweeps its ultrasonic servo head on startup, and maintains a safe 10–30 cm following distance with automatic collision-reverse protection.',
      'diag-human-robot.webp',
      'https://github.com/sadeepas/Arduino-'
    ],
    [
      'Universal Omni-Remote (ESP32 Web IR)',
      'Glassmorphic browser remote hosted on ESP32 to control TVs & media devices via 940nm Infrared with auto code scanning.',
      'Arduino & ESP32',
      'ESP32 • IRremoteESP8266 • AsyncWebServer • 940nm IR',
      'omni-remote-ui.webp',
      'No mobile app required—Universal Omni-Remote hosts a responsive Glassmorphism UI directly on an ESP32. Supports Samsung, LG, Sony, Panasonic, Philips, TCL, and NEC protocols, multi-room brand memory, mobile haptic feedback, and an automated power-code scanner.',
      'omni-remote-ui.webp | diag-omni-remote.webp',
      'https://github.com/sadeepas/Universal-Omni-Remote-ESP32-Web-IR-Controller-'
    ],
    [
      'ESP32 Gesture-Controlled 4WD Car',
      'Hand-tilt MPU6050 glove controller paired via low-latency ESP-NOW with a 4WD car and live WebSocket telemetry charts.',
      'Arduino & ESP32',
      '2x ESP32 • MPU6050 • ESP-NOW • WebSockets • L293D',
      'diag-gesture-car.webp',
      'Dual-mode 4WD robot car combining a wearable ESP32 + MPU6050 gyroscope hand controller over ESP-NOW with a real-time WebSocket command dashboard featuring virtual joysticks, E-STOP, autopilot, and live speed/battery/obstacle charts.',
      'diag-gesture-car.webp | car-photo-03.webp',
      'https://github.com/sadeepas/ESP32-Gesture-Controlled-Car'
    ],
    [
      'ESP32 4-Axis Robot Arm & Glove Suite',
      'PCA9685 4-axis robotic arm controlled by both an ESP-NOW flex-sensor wearable glove and a WebSocket motion sequencer.',
      'Arduino & ESP32',
      'ESP32 • PCA9685 • ESP-NOW • Flex Sensor • JSON',
      'diag-robot-arm.webp',
      'A complete mechatronics control suite featuring 4 smooth I2C servo axes via PCA9685, real-time gripper mirroring from an ESP-NOW flex-sensor glove, and a browser command center with virtual joystick, joint sliders, and JSON motion sequence export/import.',
      'diag-robot-arm.webp',
      'https://github.com/sadeepas/ESP32-Robot-Arm-Web-Glove-Control'
    ],
    [
      'Elite RC Telemetry Dashboard (Web BLE)',
      'Single-file Web Bluetooth telemetry suite plotting live RC velocity, acceleration, G-force, lap splits, and physics demo mode.',
      'Arduino & ESP32',
      'ESP32 • Web Bluetooth • Chart.js • Telemetry',
      'car-photo-08.webp',
      'Streams real-time vehicle performance telemetry over Web Bluetooth (BLE) to a responsive Chart.js dashboard with live Throttle/Steering/G-Force gauges, lap timing, session save/load, CSV/PNG export, and an interactive WASD physics simulator.',
      'car-photo-08.webp | diag-esp32-car.webp',
      'https://github.com/sadeepas/Elite-RC-Telemetry-Dashboard'
    ],
    [
      'ESP32 IoT Automation & Assistive Suite',
      'Six open-source hardware systems: Aegis Fire Alarm (BLE), SmartWater Pro, Auto Pump Monitor, Aura RGB Lights, Touchless Bin & Smart Blind Cane.',
      'Arduino & ESP32',
      'ESP32 • NimBLE • FastLED • HC-SR04 • WebSockets',
      'diag-iot-suite.webp',
      'A collection of 6 practical ESP32 IoT and assistive electronics builds on GitHub: Aegis Sentinel BLE Fire Alarm, SmartWater Pro BLE Plant Irrigation, Ultrasonic Water Tank & Pump Controller with dry-run protection, Aura 6-Zone WS2812B RGB Controller, Touchless Smart Dustbin, and Ultrasonic Vibration Cane for the visually impaired.',
      'diag-iot-suite.webp',
      'https://github.com/sadeepas/Aegis-Sentinel---IoT-Fire-Control-application-'
    ]
  ],
  services: [
    ['Logo & Brand Identity Design', 'Build a recognizable visual identity with logo, colors and supporting assets.', '◈'],
    ['YouTube Thumbnail & Channel Art', 'Eye-catching creator visuals designed for clarity and clicks.', '▣'],
    ['Video Editing & Motion Graphics', 'Clean edits, transitions, titles and motion graphics for modern content.', '▶'],
    ['Frontend Web Development', 'Responsive websites that are fast, accessible and visually polished.', '</>'],
    ['Social Media Graphics Package', 'Consistent social visuals for launches, promotions and campaigns.', '✦']
  ],
  features: [
    ['Visual-first thinking', 'Clear, memorable creative work built around your goals and audience.', 'palette'],
    ['Modern web craft', 'Responsive interfaces that feel fast, polished, and easy to use.', 'code'],
    ['Ready to launch', 'A focused process from idea to final assets, ready for your audience.', 'rocket']
  ],
  timeline: [
    ['2026', 'Creative Portfolio & Web Projects', 'Building modern frontend experiences and expanding design services.'],
    ['2025', 'YouTube & Design Growth', 'Created technology/gaming content while developing graphic and thumbnail skills.'],
    ['2023', 'YouTube Channel Started', 'Started creating and sharing YouTube content.'],
    ['2023', 'Web Development Started', 'Began learning and building websites with frontend technologies.'],
    ['2022', 'Video Editing Started', 'Started my video editing journey and developed creative editing skills.'],
    ['2021', 'Graphic Design Started', 'Started learning graphic design and creating visual work.']
  ],
  contact: { email: 'sadeepapemasiri2@gmail.com', location: 'Sri Lanka' },
  socials: [
    ['YouTube', 'https://www.youtube.com/@sadeepatech'],
    ['Telegram', 'https://t.me/SADEEPA_TECH'],
    ['WhatsApp', 'https://whatsapp.com/channel/0029VbD0ZsEA2pLKPEYSQd2w'],
    ['LinkedIn', 'https://www.linkedin.com/in/sadeepa-lakshan/'],
    ['GitHub', 'https://github.com/sadeepas'],
    ['Blog', 'https://sadeepatech.blogspot.com/']
  ],
  footer: 'Design. Code. Create.'
};

// Detailed structured case studies
const CASE_STUDIES = {
  'Modern Minimalist & Luxury Brand Identity Suite': {
    price: '$100–$200',
    duration: '7–30 days',
    industries: 'Agriculture +5',
    sections: [
      ['Client & Goal', 'Developed a versatile collection of premium, minimalist brand identities across tech, luxury, creative and e-commerce sectors, turning complex values into high-impact vector symbols.'],
      ['The Challenge', 'Crafting distinct emotional tones for each brand—such as luxury gold for wellness versus dynamic geometry for tech—while ensuring maximum legibility and scaling from giant print media down to a tiny website favicon.'],
      ['The Solution', 'Created tailored visual identities using strategic color psychology, negative space and custom typography. Apexora & Pixelion use monograms with clean angles and negative space. Noire uses sleek, high-end fashion typography. Shoply combines a shopping bag and a friendly smile to build instant consumer trust.']
    ]
  },
  'Minimalist & Modern Corporate Logo Design': {
    price: '$50–$100',
    duration: '1–7 days',
    industries: 'Art & Design +3',
    sections: [
      ['Client & Goals', 'The client required a versatile, minimalist visual identity system capable of scaling across diverse industries—from corporate construction to creative photography studios. The goal was to deliver clean, modern logo concepts that balance professional authority with contemporary appeal.'],
      ['Challenges', 'The primary challenge was ensuring extreme versatility. Each logo needed to maintain distinct legibility and impact across completely different mediums, from high-contrast dark backgrounds to vibrant digital displays and delicate print typography.'],
      ['Solution & Results', 'Using a precise vector design workflow, I developed diverse brand marks. Solidsculpt Constructions uses a bold, geometric architectural icon optimized for high-contrast dark and light blue backgrounds. The Symphony & Anna Velychko use fluid, elegant custom typography and fine line art for high-end creative brands. Studio Shodwe Photography uses a sleek, camera-themed negative-space emblem in a premium gold-on-black palette. All assets were delivered as fully scalable, print- and web-ready vectors.']
    ]
  },
  'Modern Minimalist Logo & Brand Identity Design': {
    price: '$100–$200',
    duration: '1–7 days',
    industries: 'Fashion Design +3',
    sections: [
      ['Client Goals', 'The objective was to deliver clean, professional and timeless visual identities for clients looking to establish a strong market presence. The designs needed to look premium, adapt seamlessly across dark and light modes, and communicate each brand’s core values at a single glance.'],
      ['Challenges & Solutions', 'Each brand required a distinct mood. Annura Styles needed a bold, geometric fashion mark, while The Symphony demanded elegant, fluid typography; I researched each industry to ensure the creative direction was spot-on. For AuraMotion and SolidSculpt I used clean geometry and abstract lines to represent motion and structure without cluttering the visual space.'],
      ['Final Delivery', 'Highly scalable, versatile vector logos that gave each business a memorable, modern face across print and digital applications.']
    ]
  },
  'MrBeast-Style CTR-Boosting YouTube Thumbnail': {
    price: 'Up to $50',
    duration: '1–7 days',
    industries: 'Marketing & Advertising +1',
    sections: [
      ['Client Goal', 'The client wanted a high-energy, viral-style YouTube thumbnail reminiscent of massive challenge videos to maximize CTR (Click-Through Rate) for a competitive gaming/challenge video—instantly conveying high stakes, immense scale and intense excitement.'],
      ['Challenges & Solution', 'Integrating a massive crowd of 100 players without making the layout cluttered. I masked and layered the contestants with slight background blur to maintain focus on the central host. Bold yellow-and-red typography ("100 PEOPLE VS $500,000"), cinematic color grading and green glows around the money pile draw the eye instantly.'],
      ['Results', 'Delivered a high-resolution, scroll-stopping thumbnail optimized for both mobile and desktop feeds.']
    ]
  },
  'High-Click AI Tech YouTube Thumbnail Design': {
    price: 'Up to $50',
    duration: '1–7 days',
    industries: 'Digital Arts +3',
    sections: [
      ['Client Goal', 'An engaging YouTube thumbnail for a technology and productivity channel aimed at boosting CTR for a video about using Artificial Intelligence to simplify daily life.'],
      ['Challenges & Solution', 'Balanced a complex subject—AI and robotics—with clean, easy-to-read mobile typography via a split-image layout: a futuristic robot portrait on one side and crisp two-color hierarchy highlighting "AI" and "TASKS EASIER". Integrated subtle brand elements including a robotic lion logo and background avatars without clutter.'],
      ['Results', 'A vibrant, professional thumbnail optimized to capture attention in a crowded YouTube feed.']
    ]
  },
  'High-Click Tech Unboxing YouTube Thumbnail': {
    price: 'Up to $50',
    duration: '1–7 days',
    industries: 'Marketing & Advertising +2',
    sections: [
      ['Client Goal', 'A high-CTR tech unboxing thumbnail featuring the OnePlus Nord 4—standing out in a crowded tech niche, emphasizing key specifications and creating an immediate emotional hook.'],
      ['Challenges & Solution', 'Arranged Processor, Camera, Battery and Display specs inside a clean vertical icon stack with high-contrast yellow typography for mobile readability. Placed the creator front-and-center with crisp cutouts of the packaging and phone, framed by "GAME CHANGER!" and "WORTH IT?" brush-stroke hooks.'],
      ['Results', 'A vibrant, balanced and highly clickable tech thumbnail using sharp masking, strategic glow effects and balanced color grading.']
    ]
  },
  'High-CTR Finance YouTube Thumbnail Design': {
    price: 'Up to $50',
    duration: '1–7 days',
    industries: 'Financial Trading +1',
    sections: [
      ['Client Goal', 'A high-performance, cinematic YouTube thumbnail for a personal finance and wealth-building video focused on maximizing CTR in a competitive niche.'],
      ['The Challenge', 'Finance topics can feel visually cluttered or dry. The frame needed to turn investing, saving and market growth into a single emotionally engaging visual readable in under two seconds.'],
      ['Solution', 'Used a realistic, emotionally expressive subject paired with bold three-tone typography ("SMART MONEY BUILDS WEALTH"), a black/green/yellow palette, investment iconography and a glowing growth chart—standing out clearly in both light and dark YouTube modes.']
    ]
  },
  'High-CTR Gaming YouTube Thumbnail Designs': {
    price: 'Up to $50',
    duration: '1–7 days',
    industries: 'Game Art +2',
    sections: [
      ['Client Goals & Overview', 'High-CTR gaming thumbnails designed to stand out in crowded feeds, drive clicks and boost engagement for both gameplay videos and live streams.'],
      ['Challenges & Creative Solutions', 'For gameplay videos, created an action-packed PUBG composition with crisp character isolation, explosions and bold yellow-white textured type. For live streams, crafted a sleek dark minimalist layout with a glowing center character, clean typography and controller accents.'],
      ['Results', 'Delivered two distinct, high-impact thumbnail styles optimized for maximum click-through rates.']
    ]
  }
};

const PORTFOLIO_CATEGORIES = [
  {
    id: 'graphic',
    title: 'Graphic Design',
    image: 'MAIN GRAPIC DESING PHOTO.png',
    description: 'Product packaging, branding, promotional design, apparel and social visuals organized across 15 browsable galleries.',
    stat: '15 collections • 155 works'
  },
  {
    id: 'frontend',
    title: 'Web & Application Design',
    image: 'main front end web development photo.png',
    description: 'Responsive websites, Glassmorphism Blogger template, AI article designer, email outreach studio and web tools.',
    stat: '12 live & UI projects'
  },
  {
    id: 'mobile',
    title: 'Mobile Applications',
    image: 'focusos-app.webp',
    description: 'Android APKs & offline-first PWAs spanning AI cooking, LKR finance, nutrition, gold forecasting and task OS.',
    stat: '9 mobile apps'
  },
  {
    id: 'electronics',
    title: 'Arduino & ESP32 Projects',
    image: 'car-photo-07.webp',
    description: 'ESP32 WiFi RC cars, FocusOS TFT desk clock, YETI desk pet, robotics, wiring schematics and open-source firmware.',
    stat: '9 hardware builds'
  },
  {
    id: 'video',
    title: 'Video Editing',
    image: 'MAIN VIDEO EDITING SERVISES.png',
    description: 'Channel branding, cinematic edits, trailer cuts and sound-design-led video storytelling.',
    stat: '2 featured channels'
  },
  {
    id: 'photography',
    title: 'Photography Project (Hobby)',
    image: 'photo-01-white-orchid-dew.webp',
    description: 'Personal hobby only — macro insects, orchids & tropical blooms, Sri Lankan heritage landmarks and illuminated festival nights.',
    stat: '4 collections • 32 photos'
  }
];

const HOBBIES_CARDS = [
  {
    tab: 'electronics',
    badgeLeft: 'HOBBY 01 · HARDWARE',
    badgeRight: '9+ BUILDS · SCHEMATICS & CODE',
    image: 'car-photo-07.webp',
    title: 'My Electronics Projects',
    description: 'Hands-on Arduino & ESP32 builds including Wi-Fi robot cars, the FocusOS TFT study clock, YETI OLED desk pet, gesture/glove robotics, universal IR remote, and BLE IoT systems—complete with photos, circuit pinouts, and firmware.',
    highlights: ['ESP32-C3 & Arduino', 'Robotics & Cars', 'Wiring Diagrams', 'GitHub Firmware'],
    cta: 'Explore Electronics Projects'
  },
  {
    tab: 'photography',
    badgeLeft: 'HOBBY 02 · VISUALS',
    badgeRight: '4 GALLERIES · 32 PHOTOS',
    image: 'photo-01-white-orchid-dew.webp',
    title: 'Photography Project',
    description: 'Capturing nature up close—macro portraits of bees, butterflies, moths and mantises, rain-kissed orchids and tropical flora, Sri Lankan heritage architecture, waterfalls, and vibrant Vesak night lights.',
    highlights: ['Macro & Insects', 'Orchids & Flora', 'Heritage & Landscapes', 'Night Festivals'],
    cta: 'Open Photography Gallery'
  }
];

const PHOTOGRAPHY_COLLECTIONS = [
  {
    title: 'Macro & Insect World',
    tag: 'Macro',
    description: 'Extreme close-up portraits of honeybees, iridescent butterflies, moths, katydids, jumping spiders, and bark mantises.',
    images: [
      'photo-03-honeybee-macro.webp',
      'photo-04-honeybee-portrait.webp',
      'photo-05-moth-macro.webp',
      'photo-06-katydid-macro.webp',
      'photo-07-butterfly-wings.webp',
      'photo-08-butterfly-macro.webp',
      'photo-09-grasshopper-macro.webp',
      'photo-10-jumping-spider.webp',
      'photo-11-bark-mantis.webp'
    ]
  },
  {
    title: 'Botanical & Orchid Macro',
    tag: 'Botanical',
    description: 'Dew-covered white orchids, vibrant Cattleya & Dendrobium blooms, butterfly pea, heliconia, cosmos, and tropical foliage.',
    images: [
      'photo-01-white-orchid-dew.webp',
      'photo-02-cattleya-orchid.webp',
      'photo-12-white-pinwheel.webp',
      'photo-13-orange-cascade.webp',
      'photo-14-crimson-chrysanthemum.webp',
      'photo-15-scarlet-bloom.webp',
      'photo-16-golden-cosmos.webp',
      'photo-17-yellow-bloom.webp',
      'photo-18-croton-foliage.webp',
      'photo-19-blue-butterfly-pea.webp',
      'photo-20-heliconia-exotic.webp',
      'photo-21-violet-dendrobium.webp',
      'photo-22-coral-rose.webp',
      'photo-23-pink-rain-lily.webp'
    ]
  },
  {
    title: 'Sri Lankan Heritage & Landscapes',
    tag: 'Landscape',
    description: 'Ancient stupas and stone ponds of Anuradhapura, cascading forest waterfalls, misty emerald valleys, and coastal dusk.',
    images: [
      'photo-29-stupa-lotus.webp',
      'photo-30-kuttam-pokuna.webp',
      'photo-31-samadhi-statue.webp',
      'photo-24-forest-stream.webp',
      'photo-25-waterfall-cascade.webp',
      'photo-26-dusk-shoreline.webp',
      'photo-32-emerald-valley.webp'
    ]
  },
  {
    title: 'Night & Festival Lights',
    tag: 'Night',
    description: 'Illuminated Sri Lankan Vesak/Poson Thorana pandols and handcrafted festival lanterns glowing against the night sky.',
    images: [
      'photo-27-thorana-lights.webp',
      'photo-28-vesak-lantern.webp'
    ]
  }
];

// Hardware pinouts, sanitized source code snippets & secondary GitHub links for Modal view
const PROJECT_TECH_DETAILS = {
  'ESP32 Smart Car & Project Phoenix (2WD)': {
    platform: 'ESP32 / ESP32-C3 SuperMini · C++',
    extraLinks: [
      ['Project Phoenix (ESP32-C3)', 'https://github.com/sadeepas/Project-Phoenix-ESP32-C3-2WD-WiFi-Car'],
      ['ESP32 Smart Car Controller', 'https://github.com/sadeepas/ESP32-Smart-Car-Controller']
    ],
    pinout: [
      ['Left Motor IN1 / IN2', 'GPIO 2 / GPIO 3', 'L298N PWM Forward / Reverse'],
      ['Right Motor IN3 / IN4', 'GPIO 6 / GPIO 7', 'L298N PWM Differential Steer'],
      ['Front Headlights 1 & 2', 'GPIO 0 / GPIO 1', 'Active HIGH LEDs'],
      ['Rear Tail / Brake LEDs', 'GPIO 4 / GPIO 5', 'Chase, Blink & Brake Effects'],
      ['Ultrasonic TRIG / ECHO', 'GPIO 9 / GPIO 10', 'HC-SR04 Safe-Stop (25 cm)'],
      ['Battery Voltage ADC', 'GPIO 8', 'Live Li-ion % Telemetry']
    ],
    codeTitle: '2w_car_2.ino — Pinout & Safe-Drive Loop (Sanitized)',
    code: `#include <WiFi.h>
#include <WebServer.h>
#include <Update.h>

#define IN1 2
#define IN2 3
#define IN3 6
#define IN4 7
#define FRONT_LED1 0
#define FRONT_LED2 1
#define BACK_LED1  4
#define BACK_LED2  5
#define TRIG_PIN   9
#define ECHO_PIN   10
#define BATTERY_PIN 8

const char* ap_ssid = "ESP32-Car";
int leftSpeed = 180, rightSpeed = 180, safeDistance = 25;
bool autoPilot = false, ultrasonicOn = true;

long getDistance() {
  digitalWrite(TRIG_PIN, LOW); delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long dur = pulseIn(ECHO_PIN, HIGH, 25000);
  return dur ? (dur * 0.034 / 2) : 999;
}`
  },
  'FocusOS / Focus Master Hardware Clock': {
    platform: 'ESP32-C3 SuperMini · ST7735 TFT + Android App',
    extraLinks: [
      ['FocusOS Companion App', 'focusos-app.webp']
    ],
    pinout: [
      ['ST7735 CS / DC / RST', 'GPIO 1 / GPIO 9 / GPIO 10', 'SPI TFT Control Lines'],
      ['ST7735 MOSI / SCLK / BL', 'GPIO 7 / GPIO 6 / GPIO 0', 'SPI Data & PWM Backlight'],
      ['Buttons UP / SEL / DOWN', 'GPIO 4 / GPIO 2 / GPIO 3', 'OneButton Tactile Navigation'],
      ['Active Buzzer', 'GPIO 5', 'Focus / Rest / Alarm Chimes'],
      ['Status / Flash LED', 'GPIO 8', 'Activity & Flashlight PWM']
    ],
    codeTitle: 'ui_news.ino — FocusOS v11.2 Hardware Config (Sanitized)',
    code: `#include <Adafruit_GFX.h>
#include <Adafruit_ST7735.h>
#include <WiFi.h>
#include <WebServer.h>
#include <OneButton.h>
#include <Preferences.h>

#define TFT_CS   1
#define TFT_DC   9
#define TFT_RST  10
#define TFT_MOSI 7
#define TFT_SCLK 6
#define TFT_BL   0

#define BTN_UP_PIN  4
#define BTN_SEL_PIN 2
#define BTN_DN_PIN  3
#define BUZZER      5
#define LED_PIN     8

String firmwareVersion = "FocusOS-v11.2";
const char* ap_ssid = "FocusOS_AP";
long countUpFocusLimit = 25 * 60;
long countUpRestLimit  = 10 * 60;`
  },
  'YETI — ESP32-C3 Desktop Robot Buddy': {
    platform: 'ESP32-C3 · SSD1306 128×64 OLED · v1.7.4',
    pinout: [
      ['OLED SDA', 'GPIO 8 (I2C)', 'SSD1306 0x3C Data'],
      ['OLED SCL', 'GPIO 9 (I2C)', 'SSD1306 0x3C Clock'],
      ['Power Rail', '3.3V / GND', 'Common Ground & Logic'],
      ['Face Engine', 'RoboEyes', 'Moods, Blink, Sass & Sleep Mode']
    ],
    codeTitle: 'YETI v1.7.4 — Mood & OLED Companion Architecture',
    code: `// YETI Desktop Companion — ESP32-C3 + SSD1306 128x64 I2C OLED
// Features: FluxGarage RoboEyes, Wi-Fi WebUI, NTP & Weather Ticker,
// Persistent Emotional Memory / Grudge State in NVS, Scheduled Sleep.

#define OLED_ADDR 0x3C
#define SCREEN_W  128
#define SCREEN_H  64
// Mood profiles: normal | happy | angry | tired | suspicious | sass`
  },
  'Arduino Smart Hand-Following Robot': {
    platform: 'Arduino Uno / Nano · OOP C++',
    pinout: [
      ['HC-SR04 TRIG / ECHO', 'D2 / D3', 'Distance Control (10–30 cm)'],
      ['Left Motor IN1 / IN2', 'D4 / D5', 'L298N Left Channel'],
      ['Right Motor IN3 / IN4', 'D6 / D7', 'L298N Right Channel'],
      ['SG90 Head Servo', 'D9 (PWM)', 'Startup Ultrasonic Sweep'],
      ['Left / Right IR Sensors', 'A0 / A1', 'Directional Hand Tracking']
    ],
    codeTitle: 'human_following_robot.cpp — OOP Robot Class',
    code: `#include <Servo.h>

class Robot {
private:
  int ultrasonicTriggerPin = 2, ultrasonicEchoPin = 3;
  int servoPin = 9;
  int leftMotor1 = 4, leftMotor2 = 5;
  int rightMotor1 = 6, rightMotor2 = 7;
  int leftIRPin = A0, rightIRPin = A1;
  Servo servo;
public:
  int measureDistance() {
    digitalWrite(ultrasonicTriggerPin, LOW); delayMicroseconds(2);
    digitalWrite(ultrasonicTriggerPin, HIGH); delayMicroseconds(10);
    digitalWrite(ultrasonicTriggerPin, LOW);
    return pulseIn(ultrasonicEchoPin, HIGH) / 58;
  }
};`
  },
  'Universal Omni-Remote (ESP32 Web IR)': {
    platform: 'ESP32 · AsyncWebServer + IRremoteESP8266',
    pinout: [
      ['940nm IR LED Anode (+)', 'GPIO 4', '38 kHz Modulated IR Burst'],
      ['NPN Driver (2N2222)', 'Base via 220Ω', 'High-Range IR Amplification'],
      ['Hosted Web UI', 'SPIFFS / Flash', 'Glassmorphic Browser Remote']
    ]
  },
  'ESP32 Gesture-Controlled 4WD Car': {
    platform: '2× ESP32 DevKit · MPU6050 + ESP-NOW + WS',
    pinout: [
      ['Glove MPU6050 SDA / SCL', 'GPIO 21 / 22', 'Hand Pitch & Roll Sensing'],
      ['Glove -> Car Link', 'ESP-NOW', 'Ultra-Low-Latency Peer Control'],
      ['Car Motor Driver', 'L293D Shield', '4WD Forward, Turn & E-STOP']
    ]
  },
  'ESP32 4-Axis Robot Arm & Glove Suite': {
    platform: '2× ESP32 + PCA9685 · ESP-NOW + WebSocket',
    pinout: [
      ['PCA9685 SDA / SCL', 'GPIO 21 / 22', 'I2C 16-Channel Servo Driver'],
      ['Arm Servos (Base..Grip)', 'Channels 0–3', 'Smooth 12-bit PWM Joint Control'],
      ['Glove Flex Sensor', 'ADC Pin', 'ESP-NOW Gripper Control']
    ]
  },
  'ESP32 IoT Automation & Assistive Suite': {
    platform: '6 Open-Source ESP32 Systems · BLE / WS / Sensors',
    extraLinks: [
      ['Aegis Sentinel (BLE Fire)', 'https://github.com/sadeepas/Aegis-Sentinel---IoT-Fire-Control-application-'],
      ['SmartWater Pro (BLE)', 'https://github.com/sadeepas/SmartWater-Pro-water-supply-application-'],
      ['Auto Water Pump Monitor', 'https://github.com/sadeepas/Smart-Water-Monitor-AND-Automatic-Pump-Controller'],
      ['Aura RGB Lights (WS2812B)', 'https://github.com/sadeepas/Aura-Lights---Advanced-RGB-LED-Control-System'],
      ['Touchless Smart Dustbin', 'https://github.com/sadeepas/-ESP32-Touchless-Smart-Dustbin-'],
      ['Smart Cane (Ultrasonic)', 'https://github.com/sadeepas/smart-cane-for-blind-people-s-']
    ],
    pinout: [
      ['Aegis Fire (Flame / Temp)', 'GPIO 34 / 35', 'NimBLE 2.x Fire Alarm + Buzzer 25'],
      ['SmartWater Soil / Pump', 'GPIO 34 / 26', 'BLE Auto Plant Irrigation'],
      ['Pump Monitor TRIG / ECHO', 'GPIO 5 / 18', 'Tank Level + Relay GPIO 2'],
      ['Aura RGB Data', 'GPIO 16', 'FastLED 6×60 WS2812B Zones'],
      ['Touchless Dustbin Servo', 'GPIO 15', 'HC-SR04 Lid Open (<20 cm, 5s)'],
      ['Smart Cane Vib / Buzzer', 'GPIO 15 / 4', 'Haptic + Audio Alert (<100 cm)']
    ]
  }
};

const GRAPHIC_COLLECTIONS = [
  {
    title: 'Dehydrated & Dried Fruits',
    tag: 'Product Packaging Design',
    description: 'MCS Vita Nature stand-up pouch packaging, promotional hero banners and product visuals for sun-dried Mango, Banana, Papaya and Pineapple slices.',
    images: [
      'vita-dried-fruits-01.webp', 'vita-dried-fruits-02.webp', 'vita-dried-fruits-03.webp', 'vita-dried-fruits-04.webp',
      'vita-dried-fruits-05.webp', 'vita-dried-fruits-06.webp', 'vita-dried-fruits-07.webp', 'vita-dried-fruits-08.webp',
      'vita-dried-fruits-09.webp', 'vita-dried-fruits-10.webp', 'vita-dried-fruits-11.webp', 'vita-dried-fruits-12.webp',
      'vita-dried-fruits-13.webp', 'vita-dried-fruits-14.webp', 'vita-dried-fruits-15.webp', 'vita-dried-fruits-16.webp'
    ]
  },
  {
    title: 'Green Nutrition & Herbal Powders',
    tag: 'Product Packaging Design',
    description: 'MCS Vita Nature botanical pouch packaging, widescreen banners and floating ingredient visuals for Moringa, Gotukola, Curry Leaf and green nutrition blends.',
    images: [
      'vita-green-nutrition-01.webp', 'vita-green-nutrition-02.webp', 'vita-green-nutrition-03.webp', 'vita-green-nutrition-04.webp',
      'vita-green-nutrition-05.webp', 'vita-green-nutrition-06.webp', 'vita-green-nutrition-07.webp', 'vita-green-nutrition-08.webp',
      'vita-green-nutrition-09.webp', 'vita-green-nutrition-10.webp', 'vita-green-nutrition-11.webp', 'vita-green-nutrition-12.webp',
      'vita-green-nutrition-13.webp', 'vita-green-nutrition-14.webp', 'vita-green-nutrition-15.webp', 'vita-green-nutrition-16.webp',
      'vita-green-nutrition-17.webp', 'vita-green-nutrition-18.webp', 'vita-green-nutrition-19.webp', 'vita-green-nutrition-20.webp',
      'vita-green-nutrition-21.webp'
    ]
  },
  {
    title: 'Natural Fruit Powders',
    tag: 'Product Packaging Design',
    description: 'MCS Vita Nature pouch packaging designs, showcase banners and product visuals for natural Mango, Banana, Papaya and Pineapple fruit powders.',
    images: [
      'vita-fruit-powders-01.webp', 'vita-fruit-powders-02.webp', 'vita-fruit-powders-03.webp', 'vita-fruit-powders-04.webp',
      'vita-fruit-powders-05.webp', 'vita-fruit-powders-06.webp', 'vita-fruit-powders-07.webp', 'vita-fruit-powders-08.webp',
      'vita-fruit-powders-09.webp', 'vita-fruit-powders-10.webp', 'vita-fruit-powders-11.webp', 'vita-fruit-powders-12.webp',
      'vita-fruit-powders-13.webp', 'vita-fruit-powders-14.webp', 'vita-fruit-powders-15.webp', 'vita-fruit-powders-16.webp'
    ]
  },
  {
    title: 'Fresh Fruit Pieces',
    tag: 'Product Packaging Design',
    description: 'MCS Vita Nature retail pouch packaging, display banners and fresh-cut fruit visuals for Mango, Banana, Papaya and Pineapple pieces.',
    images: [
      'vita-fruit-products-01.webp', 'vita-fruit-products-02.webp', 'vita-fruit-products-03.webp', 'vita-fruit-products-04.webp',
      'vita-fruit-products-05.webp', 'vita-fruit-products-06.webp', 'vita-fruit-products-07.webp', 'vita-fruit-products-08.webp',
      'vita-fruit-products-09.webp', 'vita-fruit-products-10.webp', 'vita-fruit-products-11.webp', 'vita-fruit-products-12.webp',
      'vita-fruit-products-13.webp', 'vita-fruit-products-14.webp', 'vita-fruit-products-15.webp', 'vita-fruit-products-16.webp'
    ]
  },
  {
    title: 'Natural & Organic Beverages',
    tag: 'Product Packaging Design',
    description: 'MCS Vita Nature glass bottle label designs, hero banners and splash visuals for 100% pure Mango, Banana, Papaya and Pineapple juices.',
    images: [
      'vita-organic-beverages-01.webp', 'vita-organic-beverages-02.webp', 'vita-organic-beverages-03.webp', 'vita-organic-beverages-04.webp',
      'vita-organic-beverages-05.webp', 'vita-organic-beverages-06.webp', 'vita-organic-beverages-07.webp', 'vita-organic-beverages-08.webp',
      'vita-organic-beverages-09.webp', 'vita-organic-beverages-10.webp', 'vita-organic-beverages-11.webp', 'vita-organic-beverages-12.webp',
      'vita-organic-beverages-13.webp', 'vita-organic-beverages-14.webp', 'vita-organic-beverages-15.webp', 'vita-organic-beverages-16.webp'
    ]
  },
  {
    title: 'Business Card',
    tag: 'Print',
    description: 'Professional business-card layouts that keep contact details clear, polished and ready for print.',
    images: ['BUSSINES CARD.png']
  },
  {
    title: 'Cap Design',
    tag: 'Merch',
    description: 'Custom cap artwork prepared with bold placement, clean shapes and merchandise-friendly impact.',
    images: ['CAP DEISNG.png']
  },
  {
    title: 'Food Flyers',
    tag: 'Promotion',
    description: 'Appetising promotional flyer designs created to make menus, offers and food brands stand out.',
    images: ['food flayers (4).png', 'food flayers (1).jpg', 'food flayers (1).png', 'food flayers (2).png', 'food flayers (3).png']
  },
  {
    title: 'Book Cover',
    tag: 'Editorial',
    description: 'Book-cover concepts that use strong hierarchy and visual storytelling to create an instant first impression.',
    images: ['BOOK  COVER 01.jpeg', 'BOOK  COVER 03.jpg', 'BOOK  COVER 03.png']
  },
  {
    title: 'New T-Shirt Design',
    tag: 'Merch',
    description: 'Original apparel graphics developed for eye-catching, print-ready merchandise.',
    images: [
      'NEW T SHIRT DESING (3).png', 'NEW T SHIRT DEISNG 8.png', 'NEW T SHIRT DESING (1).png',
      'NEW T SHIRT DESING (2).png', 'NEW T SHIRT DESING (4).png', 'NEW T SHIRT DESING (5).png',
      'NEW T SHIRT DESING (6).png', 'NEW T SHIRT DESING (7).png', 'NEW T SHIRT DESING (8).png'
    ]
  },
  {
    title: 'Logo Design',
    tag: 'Branding',
    description: 'Versatile logo explorations designed to give brands a clear, memorable and scalable identity.',
    images: [
      'LOGO DEISNG (11).png', 'LOGO DEISNG (1).jpg', 'LOGO DEISNG (1).png', 'LOGO DEISNG (2).jpg',
      'LOGO DEISNG (4).png', 'LOGO DEISNG (5).png', 'LOGO DEISNG (6).png', 'LOGO DEISNG (7).png',
      'LOGO DEISNG (8).png', 'LOGO DEISNG (9).png', 'LOGO DEISNG (10).png', 'LOGO DEISNG (12).png',
      'LOGO DEISNG (13).png', 'LOGO DEISNG (14).png'
    ]
  },
  {
    title: 'Advertisements',
    tag: 'Campaigns',
    description: 'Campaign-ready advertisements designed for clear messages, strong calls to action and quick attention.',
    images: [
      'Business Agency Post(ADVERTICEMENTS 02).png', 'grpaic deisng cource (ADVERTICEMENTS 01).png',
      'plumbing and wioring service(ADVERTICEMENTS 03).png', 'sale offer ad(ADVERTICEMENTS 04).png',
      'class adverticement(ADVERTICEMENTS 05.png', 'smart watch ad(ADVERTICEMENTS 06).png',
      'headphone ad(ADVERTICEMENTS 07).png'
    ]
  },
  {
    title: 'Banner Designs',
    tag: 'Print + Web',
    description: 'Large-format banner graphics arranged for instant readability and a confident brand presence.',
    images: ['BANNER DEISNGS (1).png', 'BANNER DEISNGS (2).png', 'BANNER DEISNGS (3).png', 'BANNER DEISNGS (4).png']
  },
  {
    title: 'YouTube Thumbnail Creations',
    tag: 'Content',
    description: 'High-contrast thumbnail designs made to communicate the video idea quickly and encourage clicks.',
    images: [
      'YOUTUBE THUMBNAIL CREATIONS (13).jpg', 'YOUTUBE THUMBNAIL CREATIONS (14).jpg',
      'ai money earn 2.png', 'thumbanail consept 5.png', 'THUMBNAIL 01.png', 'thumbnail 02.png',
      'ai money earning thumbnail 02.png', 'THUMBNAZIL.png', 'YOUTUBE THUMBNAIL CREATIONS (10).png',
      'YOUTUBE THUMBNAIL CREATIONS (1).jpg', 'YOUTUBE THUMBNAIL CREATIONS (1).png',
      'YOUTUBE THUMBNAIL CREATIONS (2).jpg', 'YOUTUBE THUMBNAIL CREATIONS (2).png',
      'YOUTUBE THUMBNAIL CREATIONS (3).jpg', 'YOUTUBE THUMBNAIL CREATIONS (3).png',
      'YOUTUBE THUMBNAIL CREATIONS (4).jpg', 'YOUTUBE THUMBNAIL CREATIONS (4).png',
      'YOUTUBE THUMBNAIL CREATIONS (5).png', 'YOUTUBE THUMBNAIL CREATIONS (6).png',
      'YOUTUBE THUMBNAIL CREATIONS (7).png', 'YOUTUBE THUMBNAIL CREATIONS (8).png',
      'YOUTUBE THUMBNAIL CREATIONS (9).png', 'YOUTUBE THUMBNAIL CREATIONS (11).png',
      'YOUTUBE THUMBNAIL CREATIONS (12).png'
    ]
  },
  {
    title: 'Mug Design',
    tag: 'Merch',
    description: 'Custom mug artwork created for vibrant, practical merchandise that looks great from every angle.',
    images: ['MUG DESIGCN.png', 'MUG DESIGFSN.png']
  }
];

const COMPARISONS = [
  [
    'befor 01 (in thumbnail deisng.png',
    'after 01 (in thumbnail deisng).png',
    'YouTube thumbnail redesign',
    'A clearer visual hook, stronger contrast and high-impact type for faster recognition in the feed.'
  ],
  [
    'befor 02 (in thumbnail deisng.jpg',
    'after 02(in thumbnail deisng.png',
    'YouTube thumbnail redesign',
    'A busy initial layout transformed into a focused, thumbnail with stronger hierarchy.'
  ],
  [
    'befor 03 (in logo deisng).jpg',
    'after 03 (in logo deisng).jpg',
    'Logo & branding refinement',
    'The original concept refined into a cleaner, more balanced identity that works across digital and print.'
  ],
  [
    'befor 04 (in logo deisng).png',
    'after 04 (in logo deisng).png',
    'Logo identity upgrade',
    'An early design direction developed into a polished, professional logo with a confident visual system.'
  ]
];

const SKILL_EXTRAS = {
  'Graphic Design': ['Product Packaging', 'Logo & Branding', 'YouTube Thumbnails', 'T-Shirt & Merch'],
  'Video Editing': ['Video Editing', 'Motion Graphics', 'Titles & Captions', 'Sound Design'],
  'Frontend Development': ['HTML, CSS & JS', 'Blogger & Email UI', 'AI Web Tools', 'Responsive Design'],
  'Mobile App Development': ['9 Android APKs', 'Offline AI & OCR', 'LKR Finance Tools', 'Chart.js & PDF'],
  'Arduino & ESP32 IoT': ['ESP32-C3 Cars', 'FocusOS TFT Clock', 'YETI Desk Pet', 'Schematics & Code']
};

const PACKAGES = [
  ['Graphic Design', 'Creative graphic design for thumbnails, social posts, logos and promotional artwork.', 'From $5', false],
  ['Video Editing', 'Clean, engaging video edits with transitions, titles and polished pacing.', 'From $10', true],
  ['Frontend Web Development', 'Responsive, modern websites built around your goals and audience.', 'From $75', false]
];

const PROCESS_STEPS = [
  ['01', 'Clear communication', 'Simple updates and an easy feedback process from the first message to final delivery.'],
  ['02', 'Purpose-led direction', 'Design and development choices shaped around your audience, goals and platform.'],
  ['03', 'Ready-to-use delivery', 'Polished files and responsive experiences prepared for publishing, sharing or launch.']
];

const TESTIMONIALS = [
  ['B', 'The final visuals were clean, professional and exactly what our launch needed.', 'Brand identity client', 'Logo & social assets'],
  ['C', 'Communication was fast and every revision made the design stronger.', 'Content creator client', 'Thumbnail design'],
  ['W', 'A polished website with a simple process from idea to delivery.', 'Web project client', 'Frontend website']
];

// ==========================================================================
// Helpers & State
// ==========================================================================
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const safeHref = (val) => {
  try {
    if (/^[a-zA-Z0-9_-]+\.webp$/.test(val)) return val;
    const u = new URL(String(val || ''), location.href);
    return ['https:', 'http:', 'mailto:'].includes(u.protocol) ? u.href : '#';
  } catch {
    return '#';
  }
};
const safeEmail = (val) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '')) ? String(val) : defaultData.contact.email);
const webpSrc = (src) => {
  const v = String(src || '');
  return /^https?:\/\//i.test(v) || v.startsWith('data:') ? v : v.replace(/\.(png|jpe?g)$/i, '.webp');
};

// Build merged runtime data (preserves edits made in admin.html while syncing updated defaults)
function validBackup(value) {
  if (!value || typeof value !== 'object' || !Array.isArray(value.projects)) return false;
  const text = x => typeof x === 'string' || typeof x === 'number';
  const fields = ['stats','skills','projects','services','timeline','features','socials'];
  if (!fields.every(key => value[key] === undefined || (Array.isArray(value[key]) &&
    value[key].every(row => Array.isArray(row) && row.length >= 2 && row.every(x => x == null || text(x)))))) return false;
  if (value.bio && (!Array.isArray(value.bio) || !value.bio.every(text))) return false;
  if (value.contact && (typeof value.contact !== 'object' || !Object.values(value.contact).every(text))) return false;
  return ['profileImage','name','title','tagline','availability','footer'].every(key =>
    value[key] === undefined || typeof value[key] === 'string');
}

function loadRuntimeData() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem('sadeepaPortfolioData') || 'null');
  } catch {}
  if (!validBackup(saved)) saved = null;
  const d = saved && typeof saved === 'object'
    ? {
        ...JSON.parse(JSON.stringify(defaultData)),
        ...saved,
        contact: { ...defaultData.contact, ...(saved.contact || {}) }
      }
    : JSON.parse(JSON.stringify(defaultData));

  // Respect v3+ saves from Portfolio Studio without overwriting user edits/deletions
  if (saved && Number(saved.schemaVersion) >= 3) {
    d.profileImage = d.profileImage || 'sadeepa-profile.png';
    d.contact.email = safeEmail(d.contact.email);
    if (!Array.isArray(d.skills)) d.skills = defaultData.skills;
    if (!Array.isArray(d.projects)) d.projects = defaultData.projects;
    if (!Array.isArray(d.services)) d.services = defaultData.services;
    if (!Array.isArray(d.timeline)) d.timeline = defaultData.timeline;
    return d;
  }

  // Upgrade older v1/v2 localStorage caches by merging newly added default skills & projects
  if (saved && Number(saved.schemaVersion) >= 2) {
    const existingSkills = new Set((d.skills || []).map((s) => s[0]));
    defaultData.skills.forEach((s) => { if (!existingSkills.has(s[0])) d.skills.push(s); });
    const existingProjs = new Set((d.projects || []).map((p) => p[0]));
    defaultData.projects.forEach((p) => { if (!existingProjs.has(p[0])) d.projects.push(p); });
    d.stats = defaultData.stats;
  }

  // Normalize image & URL integrity for older localStorage backups
  if (!d.profileImage || d.profileImage.includes('unsplash.com')) d.profileImage = 'sadeepa-profile.png';
  d.contact.email = safeEmail(d.contact.email);
  d.socials = (d.socials || defaultData.socials).map((s) =>
    s[0] === 'Blog' ? ['Blog', 'https://sadeepatech.blogspot.com/'] : s
  );

  const hiddenSkills = ['Logo & Branding', 'YouTube Thumbnails', 'T-Shirt Design', 'Photography'];
  const hiddenProjects = [
    'Modern SaaS Landing Page', 'YouTube Channel Branding', 'Animated Logo Reveal',
    'E-commerce T-Shirt Collection', 'Tech Brand Identity', 'Gaming Thumbnail Pack',
    'Creative Portfolio UI', 'Social Media Graphics'
  ];
  d.skills = (d.skills || defaultData.skills).filter((s) => !hiddenSkills.includes(s[0]));
  if (!d.skills.length) d.skills = defaultData.skills;

  const mapByTitle = new Map((d.projects || []).filter((p) => !hiddenProjects.includes(p[0])).map((p) => [p[0], p]));
  defaultData.projects.forEach((defP) => {
    const cur = mapByTitle.get(defP[0]);
    if (!cur) {
      mapByTitle.set(defP[0], defP);
    } else {
      // Repair historical Science Day URL-in-gallery bug
      if (defP[7] && (!cur[7] || !String(cur[7]).startsWith('http'))) cur[7] = defP[7];
      if (defP[0] === 'All-in-One Tools') {
        cur[4] = 'all-in-one-tools-preview.png';
        cur[6] = 'all-in-one-tools-preview.png';
      }
    }
  });
  d.projects = Array.from(mapByTitle.values());

  d.services = (d.services || defaultData.services).filter((s) => s[0] !== 'T-Shirt & Merchandise Design');
  d.timeline = (d.timeline || defaultData.timeline)
    .filter((t) => !['Frontend Development', 'Design Journey'].includes(t[1]))
    .sort((a, b) => Number(b[0]) - Number(a[0]));

  return d;
}

const data = loadRuntimeData();
const originalTitle = document.title;

let activeTab = 'overview';
let activeCaseFilter = 'All';
let viewerList = [];
let viewerIndex = 0;

// DOM refs
const $ = (id) => document.getElementById(id);

// Accessible image helper with automatic WebP -> original fallback
const previews = new Set([
  "after 01 (in thumbnail deisng).webp",
  "after 02(in thumbnail deisng.webp",
  "ai money earn 2.webp",
  "ai money earning thumbnail 02.webp",
  "BANNER DEISNGS (2).webp",
  "BANNER DEISNGS (3).webp",
  "befor 04 (in logo deisng).webp",
  "BOOK  COVER 01.webp",
  "BOOK  COVER 03.webp",
  "Business Agency Post(ADVERTICEMENTS 02).webp",
  "BUSSINES CARD.webp",
  "CAP DEISNG.webp",
  "car-photo-04.webp",
  "car-photo-05.webp",
  "class adverticement(ADVERTICEMENTS 05.webp",
  "email-outreach.webp",
  "epic-cut-trailers-logo.webp",
  "focus-hw-02.webp",
  "focus-ui-render.webp",
  "focus-ui-screens-1.webp",
  "food flayers (2).webp",
  "food flayers (3).webp",
  "food flayers (4).webp",
  "LOGO DEISNG (1).webp",
  "LOGO DEISNG (10).webp",
  "LOGO DEISNG (11).webp",
  "LOGO DEISNG (13).webp",
  "main front end web development photo.webp",
  "MAIN GRAPIC DESING PHOTO.webp",
  "MAIN VIDEO EDITING SERVISES.webp",
  "NEW T SHIRT DEISNG 8.webp",
  "NEW T SHIRT DESING (1).webp",
  "NEW T SHIRT DESING (2).webp",
  "NEW T SHIRT DESING (3).webp",
  "NEW T SHIRT DESING (4).webp",
  "NEW T SHIRT DESING (5).webp",
  "NEW T SHIRT DESING (6).webp",
  "NEW T SHIRT DESING (7).webp",
  "NEW T SHIRT DESING (8).webp",
  "photo-02-cattleya-orchid.webp",
  "photo-05-moth-macro.webp",
  "photo-07-butterfly-wings.webp",
  "photo-08-butterfly-macro.webp",
  "photo-09-grasshopper-macro.webp",
  "photo-11-bark-mantis.webp",
  "photo-13-orange-cascade.webp",
  "photo-14-crimson-chrysanthemum.webp",
  "photo-15-scarlet-bloom.webp",
  "photo-16-golden-cosmos.webp",
  "photo-18-croton-foliage.webp",
  "photo-19-blue-butterfly-pea.webp",
  "photo-20-heliconia-exotic.webp",
  "photo-21-violet-dendrobium.webp",
  "photo-22-coral-rose.webp",
  "photo-23-pink-rain-lily.webp",
  "photo-24-forest-stream.webp",
  "photo-25-waterfall-cascade.webp",
  "photo-26-dusk-shoreline.webp",
  "photo-27-thorana-lights.webp",
  "photo-28-vesak-lantern.webp",
  "photo-29-stupa-lotus.webp",
  "photo-30-kuttam-pokuna.webp",
  "photo-31-samadhi-statue.webp",
  "photo-32-emerald-valley.webp",
  "plumbing and wioring service(ADVERTICEMENTS 03).webp",
  "sadeepa-profile.webp",
  "thumbanail consept 5.webp",
  "thumbnail 02.webp",
  "thumbnail1.webp",
  "thumbnail3.webp",
  "thumbnail4.webp",
  "thumbnail5.webp",
  "THUMBNAZIL.webp",
  "vita-dried-fruits-01.webp",
  "vita-dried-fruits-02.webp",
  "vita-dried-fruits-03.webp",
  "vita-dried-fruits-04.webp",
  "vita-dried-fruits-09.webp",
  "vita-dried-fruits-10.webp",
  "vita-dried-fruits-12.webp",
  "vita-dried-fruits-13.webp",
  "vita-dried-fruits-14.webp",
  "vita-dried-fruits-16.webp",
  "vita-fruit-powders-01.webp",
  "vita-fruit-powders-02.webp",
  "vita-fruit-powders-03.webp",
  "vita-fruit-powders-04.webp",
  "vita-fruit-powders-05.webp",
  "vita-fruit-powders-06.webp",
  "vita-fruit-powders-07.webp",
  "vita-fruit-powders-08.webp",
  "vita-fruit-powders-09.webp",
  "vita-fruit-powders-10.webp",
  "vita-fruit-powders-11.webp",
  "vita-fruit-powders-12.webp",
  "vita-fruit-powders-13.webp",
  "vita-fruit-powders-14.webp",
  "vita-fruit-powders-15.webp",
  "vita-fruit-powders-16.webp",
  "vita-fruit-products-01.webp",
  "vita-fruit-products-02.webp",
  "vita-fruit-products-03.webp",
  "vita-fruit-products-04.webp",
  "vita-fruit-products-10.webp",
  "vita-fruit-products-13.webp",
  "vita-fruit-products-15.webp",
  "vita-fruit-products-16.webp",
  "vita-green-nutrition-01.webp",
  "vita-green-nutrition-02.webp",
  "vita-green-nutrition-03.webp",
  "vita-green-nutrition-04.webp",
  "vita-green-nutrition-05.webp",
  "vita-green-nutrition-11.webp",
  "vita-green-nutrition-12.webp",
  "vita-green-nutrition-13.webp",
  "vita-green-nutrition-15.webp",
  "vita-green-nutrition-16.webp",
  "vita-green-nutrition-17.webp",
  "vita-green-nutrition-18.webp",
  "vita-green-nutrition-19.webp",
  "vita-green-nutrition-20.webp",
  "vita-green-nutrition-21.webp",
  "vita-organic-beverages-01.webp",
  "vita-organic-beverages-02.webp",
  "vita-organic-beverages-03.webp",
  "vita-organic-beverages-04.webp",
  "vita-organic-beverages-09.webp",
  "vita-organic-beverages-11.webp",
  "vita-organic-beverages-13.webp",
  "vita-organic-beverages-14.webp",
  "vita-organic-beverages-15.webp",
  "vita-organic-beverages-16.webp",
  "YOUTUBE THUMBNAIL CREATIONS (1).webp",
  "YOUTUBE THUMBNAIL CREATIONS (10).webp",
  "YOUTUBE THUMBNAIL CREATIONS (11).webp",
  "YOUTUBE THUMBNAIL CREATIONS (13).webp",
  "YOUTUBE THUMBNAIL CREATIONS (14).webp",
  "YOUTUBE THUMBNAIL CREATIONS (2).webp",
  "YOUTUBE THUMBNAIL CREATIONS (3).webp",
  "YOUTUBE THUMBNAIL CREATIONS (4).webp",
  "YOUTUBE THUMBNAIL CREATIONS (5).webp",
  "YOUTUBE THUMBNAIL CREATIONS (6).webp",
  "YOUTUBE THUMBNAIL CREATIONS (7).webp",
  "YOUTUBE THUMBNAIL CREATIONS (8).webp",
  "YOUTUBE THUMBNAIL CREATIONS (9).webp"
]);
function previewSrc(src) {
  const file = webpSrc(src);
  return previews.has(file) ? 'thumbs/' + file : file;
}

function attachImageFallbacks(root = document) {
  root.querySelectorAll('img[data-fallback]').forEach((img) => {
    if (img.dataset.boundFb) return;
    img.dataset.boundFb = '1';
    img.addEventListener('error', function onErr() {
      const fb = this.dataset.fallback;
      if (fb && this.getAttribute('src') !== fb) {
        this.src = fb;
      } else {
        this.removeEventListener('error', onErr);
      }
    });
  });
}

// Focus trapping stack for dialogs
const focusStack = [];
function setPageInert(flag) {
  ['#siteHeader', '#mainContent', 'footer', '#scrollDock', '#quickContact'].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.inert = flag;
  });
}
function getFocusable(container) {
  return [...container.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
}
function openDialog(el, trigger, initialFocusEl) {
  focusStack.push({ el, prev: trigger || document.activeElement });
  el.hidden = false;
  setPageInert(true);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => el.classList.add('open'));
  el._trap = (e) => {
    if (e.key !== 'Tab') return;
    const list = getFocusable(el);
    if (!list.length) { e.preventDefault(); return; }
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === first || !el.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !el.contains(document.activeElement))) {
      e.preventDefault(); first.focus();
    }
  };
  el.addEventListener('keydown', el._trap);
  setTimeout(() => (initialFocusEl || getFocusable(el)[0])?.focus({ preventScroll: true }), 40);
}
function closeDialog(el, onDone) {
  el.classList.remove('open');
  if (el._trap) { el.removeEventListener('keydown', el._trap); delete el._trap; }
  const idx = focusStack.map((x) => x.el).lastIndexOf(el);
  const prev = idx >= 0 ? focusStack.splice(idx, 1)[0].prev : null;
  if (!focusStack.length) {
    setPageInert(false);
    document.body.style.overflow = '';
  }
  setTimeout(() => {
    el.hidden = true;
    onDone?.();
    prev?.focus?.({ preventScroll: true });
  }, 240);
}

// Toast
let toastTimer;
function showToast(message) {
  const toast = $('toast');
  const text = $('toastText');
  text.textContent = message;
  toast.classList.add('toast-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('toast-open'), 2400);
}

// Copy email & contact prefill
function copyEmail() {
  const email = data.contact.email;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(email).then(() => showToast('Email copied to clipboard')).catch(() => showToast(email));
  } else {
    showToast(email);
  }
}
function prefillContact(subject) {
  const form = $('contactForm');
  const sub = form.querySelector('input[name="subject"]');
  const name = form.querySelector('input[name="name"]');
  if (sub) sub.value = subject;
  $('contact').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  setTimeout(() => name?.focus({ preventScroll: true }), 450);
}

// Theme management
function applyTheme(theme, persist = false) {
  const isLight = theme === 'light';
  document.documentElement.classList.toggle('light', isLight);
  $('themeColorMeta')?.setAttribute('content', isLight ? '#FAFAFA' : '#0A0A0B');
  const btn = $('themeBtn');
  btn.innerHTML = isLight ? ICONS.moon : ICONS.sun;
  btn.setAttribute('aria-pressed', String(isLight));
  btn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  btn.title = isLight ? 'Switch to dark theme' : 'Switch to light theme';
  if (persist) {
    try { localStorage.setItem('sadeepaTheme', isLight ? 'light' : 'dark'); } catch {}
  }
}

// Colombo Live Clock
function updateClock() {
  const el = $('liveClock');
  if (!el) return;
  try {
    el.textContent = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Colombo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date());
  } catch {
    el.textContent = 'UTC+5:30';
  }
}

// ==========================================================================
// Rendering Sections
// ==========================================================================
function renderHeroAndAbout() {
  const parts = String(data.name || 'Sadeepa Lakshan').trim().split(/\s+/);
  if (parts.length > 1) {
    const last = parts.pop();
    $('heroName').innerHTML = `${esc(parts.join(' '))}<br>${esc(last)}<span class="accent-dot">.</span>`;
  } else {
    $('heroName').innerHTML = `${esc(parts[0])}<span class="accent-dot">.</span>`;
  }
  $('heroTitle').textContent = data.title;
  $('heroTagline').textContent = data.tagline;
  $('availability').textContent = data.availability;

  const profileImg = $('profileImage');
  profileImg.dataset.fallback = data.profileImage;
  profileImg.src = webpSrc(data.profileImage);

  $('bio1').textContent = data.bio[0] || '';
  $('bio2').textContent = data.bio[1] || '';
  $('bio3').textContent = data.bio[2] || '';
  $('footerText').textContent = data.footer;

  const socialHtml = data.socials.map(([label, url]) =>
    `<a target="_blank" rel="noopener" href="${esc(safeHref(url))}" class="social-chip">${SOCIAL_ICON_MAP[label] || ICONS.globe}<span>${esc(label)}</span></a>`
  ).join('');
  $('heroSocials').innerHTML = socialHtml;
  $('contactSocials').innerHTML = socialHtml;

  $('footerSocials').innerHTML = data.socials.map(([label, url]) =>
    `<a target="_blank" rel="noopener" aria-label="${esc(label)}" title="${esc(label)}" href="${esc(safeHref(url))}" class="icon-btn">${SOCIAL_ICON_MAP[label] || ICONS.globe}</a>`
  ).join('');

  $('stats').innerHTML = data.stats.map(([label, val]) => {
    const raw = String(val || '');
    const m = raw.match(/\d+/);
    const suffix = m ? raw.slice(m.index + m[0].length) : '';
    return `<div class="kpi-item"><div class="kpi-num stat-number" data-count="${esc(raw)}">0${esc(suffix)}</div><div class="kpi-label">${esc(label)}</div></div>`;
  }).join('');
}

function renderPortfolioTabs() {
  const webCount = data.projects.filter((p) => p[2] === 'Frontend Web Development').length;
  const mobileCount = data.projects.filter((p) => p[2] === 'Mobile Applications').length;
  const elecCount = data.projects.filter((p) => p[2] === 'Arduino & ESP32').length;
  const videoCount = data.projects.filter((p) => p[2] === 'Video Editing').length;
  const caseCount = data.projects.filter((p) => ['Logo Design', 'YouTube Thumbnail Design'].includes(p[2])).length;

  const tabs = [
    ['overview', 'All Work', ''],
    ['graphic', 'Graphic Design', String(GRAPHIC_COLLECTIONS.length)],
    ['cases', 'Case Studies', String(caseCount)],
    ['frontend', 'Web & App Design', String(webCount)],
    ['mobile', 'Mobile Apps', String(mobileCount)],
    ['electronics', 'Arduino & ESP32', String(elecCount)],
    ['video', 'Video Editing', String(videoCount)],
    ['photography', 'Photography', String(PHOTOGRAPHY_COLLECTIONS.length)]
  ];

  $('portfolioTabs').innerHTML = tabs.map(([id, label, count]) =>
    `<button type="button" aria-pressed="${activeTab === id}" class="tab-btn${activeTab === id ? ' active' : ''}" data-tab="${id}">${esc(label)}${count ? `<span class="tab-count">${count}</span>` : ''}</button>`
  ).join('');
}

function renderProjectCard(project, index) {
  const [title, shortDesc, cat, tools, cover] = project;
  const caseMeta = CASE_STUDIES[title];
  const priceBadge = caseMeta ? `<span class="media-badge media-badge-price">${esc(caseMeta.price)}</span>` : '';
  const tags = String(tools || '').split('•').slice(0, 2).map((t) => `<span class="tag">${esc(t.trim())}</span>`).join('');
  return `
    <article class="project-card reveal" tabindex="0" role="button" data-open-project="${index}">
      <div class="project-media">
        <img loading="lazy" src="${esc(previewSrc(cover))}" data-fallback="${esc(cover)}" alt="${esc(title)}">
        <span class="media-badge">${esc(cat)}</span>
        ${priceBadge}
      </div>
      <div class="project-body">
        <h3 class="project-title">${esc(title)}</h3>
        <p class="project-desc">${esc(shortDesc)}</p>
        <div class="project-footer">
          <div class="tag-row">${tags}</div>
          <span class="card-cta-inline">View details →</span>
        </div>
      </div>
    </article>`;
}

function renderOverview() {
  $('portfolioCategories').innerHTML = PORTFOLIO_CATEGORIES.map((c) => `
    <button type="button" class="discipline-card reveal" data-switch-tab="${c.id}">
      <div class="discipline-media">
        <img loading="lazy" src="${esc(previewSrc(c.image))}" data-fallback="${esc(c.image)}" alt="${esc(c.title)} portfolio">
        <span class="media-badge">${esc(c.stat)}</span>
      </div>
      <div class="discipline-body">
        <h3 class="discipline-title">${esc(c.title)}</h3>
        <p class="discipline-desc">${esc(c.description)}</p>
        <span class="card-cta">Explore collection ${ICONS.arrowRight}</span>
      </div>
    </button>`).join('');

  const featuredTitles = [
    'ESP32 Smart Car & Project Phoenix (2WD)',
    'FocusOS / Focus Master Hardware Clock',
    'FocusOS 15.0 — Companion Mobile App',
    'Sadeepa Tech — YouTube Channel',
    'All-in-One Tools',
    'Modern Minimalist & Luxury Brand Identity Suite'
  ];
  const featured = featuredTitles
    .map((t) => data.projects.findIndex((p) => p[0] === t))
    .filter((i) => i >= 0);

  $('featuredSpotlight').innerHTML = featured.map((idx) => renderProjectCard(data.projects[idx], idx)).join('');
  attachImageFallbacks($('portfolioPanelOverview'));
}

const packaging = GRAPHIC_COLLECTIONS.filter(col => col.tag === 'Product Packaging Design');
let packagingOpen = false;

function showPackaging(open) {
  packagingOpen = open;
  $('portfolioViewHeader').innerHTML = open
    ? '<h3>Product Packaging Design</h3><p>MCS Vita Nature · Pouch designs, bottle labels and promotional visuals</p>'
    : '<h3>Graphic Design Collections</h3><p>Choose a collection to explore the work.</p>';
  $('portfolioBackBtn').textContent = open ? '← Graphic Design' : '← All areas';
  $('portfolioSearch').placeholder = open ? 'Search packaging galleries…' : 'Search all design galleries…';
  $('portfolioSearch').value = '';
  renderGraphicCollections();
}

function renderGraphicCollections(query = '') {
  const q = String(query || '').trim().toLowerCase();
  const grouped = !packagingOpen && !q;
  const matches = GRAPHIC_COLLECTIONS
    .map((col, idx) => ({ col, idx }))
    .filter(({ col }) => packagingOpen ? packaging.includes(col) : !grouped || !packaging.includes(col))
    .filter(({ col }) => !q || `${col.title} ${col.tag} ${col.description}`.toLowerCase().includes(q));

  if (!matches.length) {
    $('projectsGrid').innerHTML = '<div class="empty-state">No design collections match that keyword. Try "Logo", "Thumbnail", or "T-Shirt".</div>';
    return;
  }

  const cover = packaging[0].images[0];
  const groupCard = grouped ? `
    <article class="project-card reveal" tabindex="0" role="button" data-packaging>
      <div class="project-media">
        <img loading="lazy" src="${esc(previewSrc(cover))}" data-fallback="${esc(cover)}" alt="MCS Vita Nature fruit packaging">
        <span class="media-badge">${packaging.length} galleries · ${packaging.reduce((sum, col) => sum + col.images.length, 0)} images</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">Product Packaging Design</h3>
        <p class="project-desc">MCS Vita Nature packaging for dried fruits, herbal blends, fruit powders, fresh fruit and beverages.</p>
        <div class="project-footer"><span class="tag">MCS Vita Nature</span><span class="card-cta-inline">Explore galleries →</span></div>
      </div>
    </article>` : '';
  $('projectsGrid').innerHTML = groupCard + matches.map(({ col, idx }) => `
    <article class="project-card reveal" tabindex="0" role="button" data-open-collection="${idx}">
      <div class="project-media">
        <img loading="lazy" src="${esc(previewSrc(col.images[0]))}" data-fallback="${esc(col.images[0])}" alt="${esc(col.title)} sample">
        <span class="media-badge">${col.images.length} image${col.images.length > 1 ? 's' : ''}</span>
        ${packaging.includes(col) ? '' : '<span class="media-badge media-badge-price">' + esc(col.tag) + '</span>'}
      </div>
      <div class="project-body">
        <h3 class="project-title">${esc(col.title)}</h3>
        <p class="project-desc">${esc(col.description)}</p>
        <div class="project-footer">
          <span class="tag">${esc(col.tag)}</span>
          <span class="card-cta-inline">Open gallery →</span>
        </div>
      </div>
    </article>`).join('');
  attachImageFallbacks($('projectsGrid'));
  observeReveals($('projectsGrid'));
}

function renderPhotographyCollections(query = '') {
  const q = String(query || '').trim().toLowerCase();
  const matches = PHOTOGRAPHY_COLLECTIONS
    .map((col, idx) => ({ col, idx }))
    .filter(({ col }) => !q || `${col.title} ${col.tag} ${col.description}`.toLowerCase().includes(q));

  if (!matches.length) {
    $('projectsGrid').innerHTML = '<div class="empty-state">No photography collections match that keyword. Try "Macro", "Orchid", or "Heritage".</div>';
    return;
  }

  $('projectsGrid').innerHTML = matches.map(({ col, idx }) => `
    <article class="project-card reveal" tabindex="0" role="button" data-open-photo-collection="${idx}">
      <div class="project-media">
        <img loading="lazy" src="${esc(previewSrc(col.images[0]))}" data-fallback="${esc(col.images[0])}" alt="${esc(col.title)} sample">
        <span class="media-badge">${col.images.length} photo${col.images.length > 1 ? 's' : ''}</span>
        <span class="media-badge media-badge-price">${esc(col.tag)}</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${esc(col.title)}</h3>
        <p class="project-desc">${esc(col.description)}</p>
        <div class="project-footer">
          <span class="tag">${esc(col.tag)}</span>
          <span class="card-cta-inline">Open gallery →</span>
        </div>
      </div>
    </article>`).join('');
  attachImageFallbacks($('projectsGrid'));
  observeReveals($('projectsGrid'));
}

function renderHobbies() {
  const grid = $('hobbiesGrid');
  if (!grid) return;
  grid.innerHTML = HOBBIES_CARDS.map((h) => `
    <button type="button" class="hobby-card reveal" data-switch-tab="${esc(h.tab)}">
      <div class="hobby-media">
        <img loading="lazy" src="${esc(previewSrc(h.image))}" data-fallback="${esc(h.image)}" alt="${esc(h.title)}">
        <div class="hobby-badges">
          <span class="hobby-badge">${esc(h.badgeLeft)}</span>
          <span class="hobby-badge hobby-badge-accent">${esc(h.badgeRight)}</span>
        </div>
      </div>
      <div class="hobby-body">
        <h3 class="hobby-title">${esc(h.title)}</h3>
        <p class="hobby-desc">${esc(h.description)}</p>
        <div class="hobby-highlights">
          ${h.highlights.map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')}
        </div>
        <div class="hobby-footer">
          <span class="card-cta" style="margin-top:0">${esc(h.cta)} ${ICONS.arrowRight}</span>
        </div>
      </div>
    </button>`).join('');
  attachImageFallbacks(grid);
}

function filterProjects() {
  const query = $('portfolioSearch').value.trim().toLowerCase();
  const cards = [...$('projectsGrid').querySelectorAll('[data-open-project]')];
  for (const card of cards) {
    const project = data.projects[card.dataset.openProject];
    card.hidden = !project.slice(0, 4).join(' ').toLowerCase().includes(query);
  }
  const count = cards.filter(card => !card.hidden).length;
  $('resultCount').textContent = count ? count + (count === 1 ? ' project' : ' projects') : 'No matches. Try a different title or tool.';
}

function renderCaseStudies() {
  const allCases = data.projects
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => ['Logo Design', 'YouTube Thumbnail Design'].includes(p[2]));

  const logoCount = allCases.filter(({ p }) => p[2] === 'Logo Design').length;
  const thumbCount = allCases.filter(({ p }) => p[2] === 'YouTube Thumbnail Design').length;

  const filters = [
    ['All', `All (${allCases.length})`],
    ['Logo Design', `Logo Design (${logoCount})`],
    ['YouTube Thumbnail Design', `YouTube Thumbnails (${thumbCount})`]
  ];

  $('portfolioSubFilters').hidden = false;
  $('portfolioSubFilters').innerHTML = filters.map(([val, label]) =>
    `<button type="button" class="filter-pill${activeCaseFilter === val ? ' active' : ''}" data-case-filter="${esc(val)}">${esc(label)}</button>`
  ).join('');

  const visible = activeCaseFilter === 'All'
    ? allCases
    : allCases.filter(({ p }) => p[2] === activeCaseFilter);

  $('projectsGrid').innerHTML = visible.map(({ p, idx }) => renderProjectCard(p, idx)).join('');
  attachImageFallbacks($('projectsGrid'));
  observeReveals($('projectsGrid'));
}

function switchPortfolioTab(tabId, scrollToSection = false) {
  activeTab = tabId;
  packagingOpen = false;
  $('portfolioBackBtn').textContent = '← All areas';
  renderPortfolioTabs();

  const overview = $('portfolioPanelOverview');
  const view = $('portfolioPanelView');
  const searchWrap = $('portfolioSearchWrap');
  const subFilters = $('portfolioSubFilters');
  const searchInput = $('portfolioSearch');

  if (tabId === 'overview') {
    overview.hidden = false;
    view.hidden = true;
  } else {
    overview.hidden = true;
    view.hidden = false;
    searchWrap.hidden = true;
    subFilters.hidden = true;

    if (tabId === 'graphic') {
      searchWrap.hidden = false;
      showPackaging(false);
    } else if (tabId === 'photography') {
      $('portfolioViewHeader').innerHTML = '<h3>Photography Project (Personal Hobby)</h3><p>Captured purely as a hobby — not offered as a commercial service. Click any gallery to inspect in full screen.</p>';
      searchWrap.hidden = false;
      searchInput.placeholder = 'Search photography (e.g. Macro, Orchid, Heritage)...';
      searchInput.value = '';
      renderPhotographyCollections('');
    } else if (tabId === 'cases') {
      $('portfolioViewHeader').innerHTML = '<h3>Client Case Studies</h3><p>Detailed breakdowns covering goals, creative challenges, solutions and pricing tiers.</p>';
      activeCaseFilter = 'All';
      renderCaseStudies();
    } else if (tabId === 'frontend') {
      $('portfolioViewHeader').innerHTML = '<h3>Web &amp; Application Design</h3><p>Responsive websites, Glassmorphism Blogger template, AI article designer, email outreach studio and creative web tools.</p>';
      const items = data.projects
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => p[2] === 'Frontend Web Development');
      $('projectsGrid').innerHTML = items.map(({ p, idx }) => renderProjectCard(p, idx)).join('');
      attachImageFallbacks($('projectsGrid'));
    } else if (tabId === 'mobile') {
      $('portfolioViewHeader').innerHTML = '<h3>Mobile Applications (Android &amp; PWA)</h3><p>Android APKs and offline-first mobile utilities across AI cooking, LKR finance, nutrition, gold forecasting and productivity.</p>';
      const items = data.projects
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => p[2] === 'Mobile Applications');
      $('projectsGrid').innerHTML = items.map(({ p, idx }) => renderProjectCard(p, idx)).join('');
      attachImageFallbacks($('projectsGrid'));
    } else if (tabId === 'electronics') {
      $('portfolioViewHeader').innerHTML = '<h3>Arduino &amp; ESP32 Electronics Projects</h3><p>Click any build to inspect hardware photos, wiring schematics, GPIO pinout maps, firmware code snippets and GitHub repositories.</p>';
      const items = data.projects
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => p[2] === 'Arduino & ESP32');
      $('projectsGrid').innerHTML = items.map(({ p, idx }) => renderProjectCard(p, idx)).join('');
      attachImageFallbacks($('projectsGrid'));
    } else if (tabId === 'video') {
      $('portfolioViewHeader').innerHTML = '<h3>Video Editing &amp; Channels</h3><p>Creator ecosystems focused on tutorials, hardware reviews and cinematic edits.</p>';
      const items = data.projects
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => p[2] === 'Video Editing');
      $('projectsGrid').innerHTML = items.map(({ p, idx }) => renderProjectCard(p, idx)).join('');
      attachImageFallbacks($('projectsGrid'));
    }
    if (!['graphic','photography'].includes(tabId)) {
      searchWrap.hidden = false;
      searchInput.value = '';
      searchInput.placeholder = 'Search by project or tool…';
      filterProjects();
    } else $('resultCount').textContent = '';
    observeReveals(view);
  }

  if (tabId === 'overview') {
    observeReveals(overview);
  }

  if (scrollToSection) {
    $('projects').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
}

function renderComparisons() {
  $('comparisonGallery').innerHTML = COMPARISONS.map(([before, after, title, caption], idx) => `
    <article class="compare-card reveal">
      <div class="compare-frame" style="--pos:52%">
        <img class="compare-before" loading="lazy" src="${esc(previewSrc(before))}" data-fallback="${esc(before)}" alt="${esc(title)} before editing">
        <div class="compare-after-wrap">
          <img loading="lazy" src="${esc(previewSrc(after))}" data-fallback="${esc(after)}" alt="${esc(title)} final design">
        </div>
        <span class="compare-tag compare-tag-after">AFTER</span>
        <span class="compare-tag compare-tag-before">BEFORE</span>
        <span class="compare-divider" aria-hidden="true"></span>
        <span class="compare-handle" aria-hidden="true">${ICONS.compare}</span>
        <input class="compare-range" type="range" min="0" max="100" value="52" aria-label="Compare before and after for ${esc(title)} item ${idx + 1}">
      </div>
      <div class="compare-meta">
        <h3>${esc(title)}</h3>
        <p>${esc(caption)}</p>
      </div>
    </article>`).join('');

  $('comparisonGallery').querySelectorAll('.compare-range').forEach((input) => {
    input.addEventListener('input', () => {
      input.closest('.compare-frame').style.setProperty('--pos', `${input.value}%`);
    });
  });
  attachImageFallbacks($('comparisonGallery'));
}

function renderSkillsAndFeatures() {
  const iconMap = { palette: ICONS.palette, video: ICONS.video, code: ICONS.code, rocket: ICONS.rocket };
  $('skillsGrid').innerHTML = data.skills.map(([name, tools, , iconKey]) => {
    const extras = SKILL_EXTRAS[name] || [];
    const isGraphic = name === 'Graphic Design';
    const actionLabel = isGraphic ? `Explore ${GRAPHIC_COLLECTIONS.length} services →` : 'View projects →';
    return `
      <button type="button" class="skill-card reveal" data-skill="${esc(name)}">
        <div class="skill-top">
          <span class="skill-icon-box">${iconMap[iconKey] || ICONS.palette}</span>
        </div>
        <h3 class="skill-name">${esc(name)}</h3>
        <p class="skill-tools">${esc(tools)}</p>
        <div class="skill-chips">${extras.map((item) => `<span class="skill-chip">${esc(item)}</span>`).join('')}</div>
        <span class="card-cta">${actionLabel}</span>
      </button>`;
  }).join('');

  $('featuresGrid').innerHTML = (data.features || defaultData.features).map(([title, desc, iconKey]) => `
    <article class="feature-tile reveal">
      ${iconMap[iconKey] || ICONS.rocket}
      <h3>${esc(title)}</h3>
      <p>${esc(desc)}</p>
    </article>`).join('');
}

function renderServicesAndPackages() {
  $('servicesGrid').innerHTML = data.services.map(([title, desc], i) => `
    <article class="service-row reveal">
      <span class="service-num">${String(i + 1).padStart(2, '0')}</span>
      <h3 class="service-name">${esc(title)}</h3>
      <p class="service-desc">${esc(desc)} <button type="button" class="text-link" data-switch-tab="${/web/i.test(title) ? 'frontend' : /video/i.test(title) ? 'video' : 'graphic'}">See examples →</button></p>
      <button type="button" class="service-cta" data-quote="${esc(`Inquiry: ${title}`)}">Get Quote →</button>
    </article>`).join('');

  $('packagesGrid').innerHTML = PACKAGES.map(([title, desc, price, featured]) => `
    <article class="package-card reveal${featured ? ' featured' : ''}">
      ${featured ? '<span class="package-badge">VIDEO</span>' : ''}
      <span class="mono-label">STARTING PRICE · USD</span>
      <div class="package-price">${esc(price)}</div>
      <h3 class="package-title">${esc(title)}</h3>
      <p class="package-desc">${esc(desc)}</p>
      <button type="button" class="btn ${featured ? 'btn-primary' : 'btn-secondary'} package-btn" data-quote="${esc(`Package Quote: ${title} (${price})`)}">Request a quote →</button>
    </article>`).join('');
}

function renderProcessAndTestimonials() {
  $('clientExperienceGrid').innerHTML = PROCESS_STEPS.map(([step, title, desc]) => `
    <article class="process-card reveal">
      <span class="process-step">STEP ${step}</span>
      <h3>${esc(title)}</h3>
      <p>${esc(desc)}</p>
    </article>`).join('');

  $('testimonialsGrid').innerHTML = TESTIMONIALS.map(([initial, quote, role, type]) => `
    <figure class="quote-card reveal">
      <span class="quote-mark" aria-hidden="true">“</span>
      <blockquote>${esc(quote)}</blockquote>
      <figcaption class="quote-author">
        <span class="author-avatar" aria-hidden="true">${esc(initial)}</span>
        <div><strong>${esc(role)}</strong><span>${esc(type)}</span></div>
      </figcaption>
    </figure>`).join('');
}

function renderTimeline() {
  $('timelineGrid').innerHTML = data.timeline.map(([year, title, desc]) => `
    <article class="timeline-row reveal">
      <span class="timeline-year">${esc(year)}</span>
      <span class="timeline-track" aria-hidden="true"><span class="timeline-dot"></span></span>
      <div class="timeline-content">
        <h3>${esc(title)}</h3>
        <p>${esc(desc)}</p>
      </div>
    </article>`).join('');
}

function renderContact() {
  const email = data.contact.email;
  const quickMsg = 'Hello Sadeepa, I would like to discuss a project with you.';
  $('contactInfo').innerHTML = `
    <div class="contact-card">
      <a class="contact-card-link" href="mailto:${esc(email)}">
        <span class="mono-label">EMAIL</span>
        <strong>${esc(email)}</strong>
      </a>
      <button type="button" class="copy-btn" id="copyEmailBtn">COPY</button>
    </div>
    <div class="contact-card">
      <a class="contact-card-link" target="_blank" rel="noopener" href="https://wa.me/94757877836?text=${encodeURIComponent(quickMsg)}">
        <span class="mono-label">WHATSAPP DIRECT</span>
        <strong>+94 75 787 7836</strong>
      </a>
      <span class="mono-label" style="color:var(--success)">ONLINE</span>
    </div>
    <div class="contact-card">
      <div class="contact-card-link">
        <span class="mono-label">LOCATION</span>
        <strong>${esc(data.contact.location)}</strong>
      </div>
    </div>`;

  $('quickWhatsApp').href = `https://wa.me/94757877836?text=${encodeURIComponent(quickMsg)}`;
  $('quickEmail').href = `mailto:${email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(quickMsg)}`;
  $('copyEmailBtn').addEventListener('click', copyEmail);
}

// ==========================================================================
// Modals & Full-Screen Lightbox
// ==========================================================================
function openSkillModal(trigger) {
  $('skillModalCards').innerHTML = GRAPHIC_COLLECTIONS.map((col, idx) => `
    <button type="button" class="service-modal-card" data-modal-collection="${idx}">
      <div class="service-modal-head">
        <span class="service-modal-tag">${esc(col.tag)}</span>
        <span class="mono-meta">${col.images.length}</span>
      </div>
      <h4>${esc(col.title)}</h4>
      <p>${esc(col.description)}</p>
      <span class="service-modal-link">Open gallery →</span>
    </button>`).join('');
  openDialog($('skillModal'), trigger, $('closeSkillModal'));
}

function setModalGallery(items) {
  viewerList = items;
  $('modalGallery').innerHTML = items.map((item, idx) => `
    <button type="button" class="gallery-tile" data-open-lightbox="${idx}" aria-label="View ${esc(item.alt)} full screen">
      <img loading="lazy" src="${esc(previewSrc(item.raw))}" data-fallback="${esc(item.raw)}" alt="${esc(item.alt)}">
    </button>`).join('');
  attachImageFallbacks($('modalGallery'));
}

function openCollectionModal(index, trigger, sourceList = GRAPHIC_COLLECTIONS, categoryPrefix = 'GRAPHIC DESIGN') {
  $('shareProject').hidden = true;
  const col = sourceList[index];
  if (!col) return;
  document.title = `${col.title} | Sadeepa Lakshan`;
  $('modalCat').textContent = `${categoryPrefix} • ${col.tag.toUpperCase()}`;
  $('modalTitle').textContent = col.title;

  const img = $('modalImg');
  img.dataset.fallback = col.images[0];
  img.src = webpSrc(col.images[0]);
  img.alt = col.title;
  img.onclick = () => openLightbox(0, img);

  $('modalMetaBar').hidden = true;
  $('modalStructured').hidden = true;
  $('modalDesc').hidden = false;
  $('modalDesc').textContent = col.description;
  $('modalLink').hidden = true;
  $('modalRepoLink').hidden = true;
  $('modalExtraLinks').hidden = true;
  $('modalPinout').hidden = true;
  $('modalCodeWrap').hidden = true;
  const isPhoto = categoryPrefix === 'PHOTOGRAPHY';
  $('modalQuoteBtn').hidden = isPhoto;
  $('modalQuoteBtn').onclick = () => {
    closeDialog($('modal'));
    prefillContact(`Design Inquiry: ${col.title}`);
  };
  $('modalTags').innerHTML = `
    <span class="tag">${col.images.length} ${isPhoto ? 'photo' : 'design'}${col.images.length > 1 ? 's' : ''}</span>
    <span class="tag">${esc(col.tag)}</span>
    <span class="tag">Click any preview to zoom</span>`;

  setModalGallery(col.images.map((raw, n) => ({ raw, alt: `${col.title} — ${n + 1}` })));
  attachImageFallbacks($('modal'));
  openDialog($('modal'), trigger, $('closeModal'));
}

const projectSlug = title => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function openProjectModal(index, trigger) {
  $('shareProject').hidden = false;
  $('shareProject').onclick = async () => {
    const url = new URL(location.href);
    url.hash = 'projects';
    url.searchParams.set('work', projectSlug(data.projects[index][0]));
    try { await navigator.clipboard.writeText(url.href); showToast('Project link copied'); }
    catch { window.prompt('Copy this project link', url.href); }
  };
  const p = data.projects[index];
  if (!p) return;
  const [title, shortDesc, cat, tools, cover, fullDesc, galleryStr, url] = p;
  document.title = `${title} | Sadeepa Lakshan`;

  $('modalCat').textContent = cat.toUpperCase();
  $('modalTitle').textContent = title;

  const img = $('modalImg');
  img.dataset.fallback = cover;
  img.src = webpSrc(cover);
  img.alt = title;
  img.onclick = () => openLightbox(0, img);

  const structured = CASE_STUDIES[title];
  if (structured) {
    $('modalMetaBar').hidden = false;
    $('modalMetaBar').innerHTML = `
      <div class="modal-meta-item"><span>Price Range</span><strong>${esc(structured.price)}</strong></div>
      <div class="modal-meta-item"><span>Duration</span><strong>${esc(structured.duration)}</strong></div>
      <div class="modal-meta-item"><span>Industries</span><strong>${esc(structured.industries)}</strong></div>`;
    $('modalStructured').hidden = false;
    $('modalStructured').innerHTML = structured.sections.map(([heading, body]) =>
      `<div class="case-section"><h4>${esc(heading)}</h4><p>${esc(body)}</p></div>`
    ).join('');
    $('modalDesc').hidden = true;
  } else {
    $('modalMetaBar').hidden = true;
    $('modalStructured').hidden = true;
    $('modalDesc').hidden = false;
    $('modalDesc').textContent = fullDesc || shortDesc;
  }

  const linkBtn = $('modalLink');
  if (url) {
    const isYt = /(?:youtube\.com|youtu\.be)/i.test(url);
    const isGh = /github\.com/i.test(url);
    linkBtn.hidden = false;
    linkBtn.href = safeHref(url);
    linkBtn.innerHTML = `<span>${isYt ? 'Visit Channel' : isGh ? 'View on GitHub' : 'Visit Website'}</span>${ICONS.external}`;
  } else {
    linkBtn.hidden = true;
  }
  $('modalRepoLink').hidden = true;

  const tech = PROJECT_TECH_DETAILS[title];
  const extraEl = $('modalExtraLinks');
  const pinoutEl = $('modalPinout');
  const codeWrap = $('modalCodeWrap');

  if (tech?.extraLinks?.length) {
    extraEl.hidden = false;
    extraEl.innerHTML = tech.extraLinks.map(([lbl, href]) =>
      `<a target="_blank" rel="noopener" class="repo-chip-link" href="${esc(safeHref(href))}">${ICONS.github}<span>${esc(lbl)}</span>${ICONS.external}</a>`
    ).join('');
  } else {
    extraEl.hidden = true;
    extraEl.innerHTML = '';
  }

  if (tech?.pinout?.length) {
    pinoutEl.hidden = false;
    pinoutEl.innerHTML = `
      <div class="modal-pinout-head">${esc(tech.platform || 'HARDWARE PINOUT & INTERFACE')}</div>
      <table class="modal-pinout-table">
        <thead><tr><th>Component</th><th>GPIO / Pin</th><th>Details</th></tr></thead>
        <tbody>${tech.pinout.map(([comp, pin, fn]) => `<tr><td>${esc(comp)}</td><td><code>${esc(pin)}</code></td><td>${esc(fn)}</td></tr>`).join('')}</tbody>
      </table>`;
  } else {
    pinoutEl.hidden = true;
    pinoutEl.innerHTML = '';
  }

  if (tech?.code) {
    codeWrap.hidden = false;
    $('modalCodeTitle').textContent = tech.codeTitle || 'FIRMWARE / SOURCE PREVIEW';
    $('modalCodeText').textContent = tech.code;
  } else {
    codeWrap.hidden = true;
    $('modalCodeText').textContent = '';
  }

  $('modalQuoteBtn').hidden = false;
  $('modalQuoteBtn').onclick = () => {
    closeDialog($('modal'));
    prefillContact(`Project Inquiry: ${title}`);
  };

  $('modalTags').innerHTML = String(tools || '').split('•').filter(Boolean).map((t) => `<span class="tag">${esc(t.trim())}</span>`).join('');

  const rawList = String(galleryStr || cover).split('|').map((x) => x.trim()).filter(Boolean);
  setModalGallery(rawList.map((raw, n) => ({ raw, alt: `${title} preview ${n + 1}` })));
  attachImageFallbacks($('modal'));
  openDialog($('modal'), trigger, $('closeModal'));
}

// Lightbox with reliable index, WebP fallback, zoom, swipe & keyboard
function renderLightboxSlide(direction = 0) {
  const item = viewerList[viewerIndex];
  if (!item) return;
  const img = $('imageViewerImg');
  img.classList.remove('zoomed');
  $('zoomImageBtn').setAttribute('aria-pressed', 'false');
  $('zoomImageBtn').innerHTML = ICONS.zoomIn;

  img.style.transition = 'none';
  img.style.opacity = '0';
  img.style.transform = direction ? `translateX(${direction > 0 ? 48 : -48}px) scale(0.97)` : 'scale(0.97)';

  img.dataset.fallback = item.raw;
  img.src = webpSrc(item.raw);
  img.alt = item.alt;

  $('imageViewerLabel').textContent = item.alt;
  $('imageViewerCounter').textContent = viewerList.length > 1
    ? `${viewerIndex + 1} / ${viewerList.length}  ·  Use arrows or swipe`
    : 'Press Esc or click close';

  const hasMultiple = viewerList.length > 1;
  $('previousImage').hidden = !hasMultiple;
  $('nextImage').hidden = !hasMultiple;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      img.style.transition = 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.22s ease';
      img.style.transform = 'translate(0, 0) scale(1)';
      img.style.opacity = '1';
    });
  });

  // Preload neighbours
  if (hasMultiple) {
    [-1, 1].forEach((step) => {
      const next = viewerList[(viewerIndex + step + viewerList.length) % viewerList.length];
      if (next) { const pre = new Image(); pre.src = webpSrc(next.raw); }
    });
  }
}

function openLightbox(index, trigger) {
  if (!viewerList.length) return;
  viewerIndex = Math.max(0, Math.min(viewerList.length - 1, index));
  attachImageFallbacks($('imageViewer'));
  renderLightboxSlide(0);
  openDialog($('imageViewer'), trigger, $('closeImageViewer'));
}

function stepLightbox(dir) {
  if (viewerList.length < 2) return;
  viewerIndex = (viewerIndex + dir + viewerList.length) % viewerList.length;
  renderLightboxSlide(dir);
}

function toggleLightboxZoom() {
  const img = $('imageViewerImg');
  const zoomed = img.classList.toggle('zoomed');
  const btn = $('zoomImageBtn');
  btn.setAttribute('aria-pressed', String(zoomed));
  btn.innerHTML = zoomed ? ICONS.zoomOut : ICONS.zoomIn;
}

// ==========================================================================
// Observers, Navigation & Global Event Listeners
// ==========================================================================
const RING_CIRCUMFERENCE = 119.38;

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const el = entry.target;
    if (entry.isIntersecting) {
      el.classList.add('show');
      return;
    }
    const rect = entry.boundingClientRect;
    if (rect.bottom <= 0) {
      el.dataset.revealFrom = 'top';
      el.classList.remove('show');
    } else if (rect.top >= innerHeight) {
      el.dataset.revealFrom = 'bottom';
      el.classList.remove('show');
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

function observeReveals(root = document) {
  const staggerGroups = new Map();
  root.querySelectorAll('.reveal').forEach((el) => {
    const parent = el.parentElement;
    if (parent && parent.children.length > 1) {
      const idx = staggerGroups.get(parent) || 0;
      el.style.setProperty('--reveal-delay', `${(idx % 4) * 60}ms`);
      staggerGroups.set(parent, idx + 1);
    }
    const rect = el.getBoundingClientRect();
    if (rect.bottom <= 0) {
      el.dataset.revealFrom = 'top';
    } else {
      el.dataset.revealFrom = 'bottom';
    }
    revealObserver.observe(el);
  });
}

function animateStatNumber(el, delayMs = 0) {
  const raw = el.dataset.count || '';
  const m = raw.match(/\d+/);
  const target = m ? Number(m[0]) : 0;
  const suffix = m ? raw.slice(m.index + m[0].length) : '';
  const card = el.closest('.kpi-item');

  if (el._countRaf) cancelAnimationFrame(el._countRaf);
  if (el._countTimer) clearTimeout(el._countTimer);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = raw;
    if (card) {
      card.classList.remove('kpi-counting');
      card.classList.add('kpi-done');
    }
    return;
  }

  el.textContent = `0${suffix}`;
  if (card) card.classList.remove('kpi-done', 'kpi-counting');

  el._countTimer = setTimeout(() => {
    if (card) card.classList.add('kpi-counting');
    const start = performance.now();
    const dur = 1150;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) {
        el._countRaf = requestAnimationFrame(tick);
      } else {
        el.textContent = raw;
        if (card) {
          card.classList.remove('kpi-counting');
          card.classList.add('kpi-done');
        }
      }
    };
    el._countRaf = requestAnimationFrame(tick);
  }, delayMs);
}



function initCounters() {
  const statsStrip = $('stats');
  if (!statsStrip) return;
  const numbers = [...statsStrip.querySelectorAll('.stat-number')];
  if (!numbers.length) return;

  const run = () => {
    if (document.body.classList.contains('is-loading')) return;
    numbers.forEach((el, idx) => animateStatNumber(el, 280 + idx * 95));
  };



  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (!statsStrip.dataset.activeRun) {
          statsStrip.dataset.activeRun = '1';
          run();
        }
      } else {
        delete statsStrip.dataset.activeRun;
        numbers.forEach((el) => {
          if (el._countRaf) cancelAnimationFrame(el._countRaf);
          if (el._countTimer) clearTimeout(el._countTimer);
          const raw = el.dataset.count || '';
          const m = raw.match(/\d+/);
          const suffix = m ? raw.slice(m.index + m[0].length) : '';
          el.textContent = `0${suffix}`;
          el.closest('.kpi-item')?.classList.remove('kpi-counting', 'kpi-done');
        });
      }
    });
  }, { threshold: 0.25 });

  obs.observe(statsStrip);
}

function initScrollEffects() {
  const header = $('siteHeader');
  const bar = $('scrollProgress');
  const dock = $('scrollDock');
  const topBtn = $('topBtn');
  const downBtn = $('downBtn');
  const ring = $('scrollRingProgress');
  const heroCueWrap = $('heroScrollCueWrap');
  const navLinks = [...document.querySelectorAll('#desktopNav .nav-link')];
  const timelineRows = [...document.querySelectorAll('#timelineGrid .timeline-row')];

  let lastY = scrollY;
  let rafId = 0;

  const updateTimelineFocus = () => {
    if (!timelineRows.length) return;
    const focusY = innerHeight * 0.56;
    let activeIdx = -1;
    timelineRows.forEach((row, i) => {
      const rect = row.getBoundingClientRect();
      const mid = rect.top + rect.height * 0.35;
      const passed = mid <= focusY;
      row.classList.toggle('is-passed', passed);
      if (passed) activeIdx = i;
    });
    timelineRows.forEach((row, i) => {
      row.classList.toggle('is-active', i === activeIdx && activeIdx >= 0);
    });
  };

  const updateScrollUI = () => {
    rafId = 0;
    const y = scrollY;
    const doc = document.documentElement;
    const max = Math.max(0, doc.scrollHeight - innerHeight);
    const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    if (y !== lastY) {
      doc.dataset.scrollDir = y < lastY ? 'up' : 'down';
      lastY = y;
    }

    header.classList.toggle('scrolled', y > 18);
    bar.style.width = `${pct * 100}%`;
    if (ring) {
      ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pct));
    }

    const hideTop = y < 240;
    const hideDown = max <= 80 || y >= max - 90;
    topBtn.classList.toggle('top-hidden', hideTop);
    if (downBtn) downBtn.classList.toggle('down-hidden', hideDown);
    if (dock) dock.classList.toggle('dock-empty', hideTop && hideDown);
    if (heroCueWrap) heroCueWrap.classList.toggle('cue-hidden', y > 180);

    const heroProgress = Math.min(1, Math.max(0, y / Math.max(innerHeight, 600)));
    doc.style.setProperty('--scroll-hero', heroProgress.toFixed(3));
    updateTimelineFocus();
  };

  const onScroll = () => {
    if (!rafId) rafId = requestAnimationFrame(updateScrollUI);
  };

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  updateScrollUI();

  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    });
  }, { rootMargin: '-30% 0px -55% 0px' });
  document.querySelectorAll('main > section[id]').forEach((s) => secObs.observe(s));
}

function bindEvents() {
  // Theme & Mobile Menu
  $('themeBtn').addEventListener('click', () => {
    applyTheme(document.documentElement.classList.contains('light') ? 'dark' : 'light', true);
  });

  const menuBtn = $('menuBtn');
  const mobileNav = $('mobileNav');
  menuBtn.innerHTML = ICONS.menu;
  menuBtn.addEventListener('click', () => {
    const opening = mobileNav.hidden;
    mobileNav.hidden = !opening;
    menuBtn.setAttribute('aria-expanded', String(opening));
    menuBtn.innerHTML = opening ? ICONS.close : ICONS.menu;
    document.body.style.overflow = opening ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = ICONS.menu;
    document.body.style.overflow = '';
  }));

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!mobileNav.hidden) { menuBtn.click(); menuBtn.focus(); }
    if (!quickMenu.hidden) { hireBtn.click(); hireBtn.focus(); }
  });
  $('modalImg').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); }
  });

  // Quick contact FAB
  const quickMenu = $('quickContactMenu');
  const hireBtn = $('hireMeBtn');
  hireBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = quickMenu.hidden;
    quickMenu.hidden = !open;
    hireBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!$('quickContact').contains(e.target)) {
      quickMenu.hidden = true;
      hireBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Scroll Up & Down controls
  $('topBtn').addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
  $('downBtn')?.addEventListener('click', () => {
    const targets = [...document.querySelectorAll('main > section[id], footer')];
    const next = targets.find((el) => el.getBoundingClientRect().top > 110);
    if (next) {
      next.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    } else {
      scrollTo({ top: document.documentElement.scrollHeight - innerHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  });

  // Portfolio search & back button
  $('portfolioSearch').addEventListener('input', (e) => {
    if (activeTab === 'graphic') renderGraphicCollections(e.target.value);
    else if (activeTab === 'photography') renderPhotographyCollections(e.target.value);
    else filterProjects();
  });
  $('portfolioBackBtn').addEventListener('click', () => {
    if (!packagingOpen) return switchPortfolioTab('overview');
    showPackaging(false);
    $('projectsGrid').querySelector('[data-packaging]').focus();
  });

  $('copyCodeBtn')?.addEventListener('click', () => {
    const txt = $('modalCodeText')?.textContent || '';
    if (!txt) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast('Code copied to clipboard')).catch(() => showToast('Copy failed'));
    }
  });

  // Event delegation for dynamic interactive cards/buttons
  document.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) { switchPortfolioTab(tabBtn.dataset.tab); $('portfolioTabs').querySelector('[aria-pressed=true]').focus({preventScroll:true}); return; }

    const switchBtn = e.target.closest('[data-switch-tab]');
    if (switchBtn) { switchPortfolioTab(switchBtn.dataset.switchTab, true); return; }

    const caseFilter = e.target.closest('[data-case-filter]');
    if (caseFilter) {
      activeCaseFilter = caseFilter.dataset.caseFilter;
      renderCaseStudies();
      filterProjects();
      return;
    }

    if (e.target.closest('[data-packaging]')) {
      showPackaging(true);
      $('portfolioBackBtn').focus({ preventScroll: true });
      $('portfolioViewHeader').scrollIntoView({ block: 'start' });
      return;
    }
    const colCard = e.target.closest('[data-open-collection]');
    if (colCard) { openCollectionModal(Number(colCard.dataset.openCollection), colCard, GRAPHIC_COLLECTIONS, 'GRAPHIC DESIGN'); return; }

    const photoCard = e.target.closest('[data-open-photo-collection]');
    if (photoCard) { openCollectionModal(Number(photoCard.dataset.openPhotoCollection), photoCard, PHOTOGRAPHY_COLLECTIONS, 'PHOTOGRAPHY'); return; }

    const projCard = e.target.closest('[data-open-project]');
    if (projCard) { openProjectModal(Number(projCard.dataset.openProject), projCard); return; }

    const skillBtn = e.target.closest('[data-skill]');
    if (skillBtn) {
      const name = skillBtn.dataset.skill;
      if (name === 'Graphic Design') openSkillModal(skillBtn);
      else if (name === 'Video Editing') switchPortfolioTab('video', true);
      else if (name === 'Frontend Development') switchPortfolioTab('frontend', true);
      else if (name === 'Mobile App Development') switchPortfolioTab('mobile', true);
      else if (name === 'Arduino & ESP32 IoT') switchPortfolioTab('electronics', true);
      return;
    }

    const modalCol = e.target.closest('[data-modal-collection]');
    if (modalCol) {
      const idx = Number(modalCol.dataset.modalCollection);
      closeDialog($('skillModal'), () => openCollectionModal(idx, modalCol));
      return;
    }

    const quoteBtn = e.target.closest('[data-quote]');
    if (quoteBtn) { prefillContact(quoteBtn.dataset.quote); return; }

    const lbBtn = e.target.closest('[data-open-lightbox]');
    if (lbBtn) { openLightbox(Number(lbBtn.dataset.openLightbox), lbBtn); }
  });

  // Keyboard activation for clickable cards
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-packaging],[data-open-project],[data-open-collection],[data-open-photo-collection]')) {
      e.preventDefault();
      e.target.click();
      return;
    }
    if (!$('imageViewer').hidden) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); return; }
    }
    if (e.key === 'Escape') {
      if (!$('imageViewer').hidden) closeDialog($('imageViewer'), () => { $('imageViewerImg').src = ''; });
      else if (!$('skillModal').hidden) closeDialog($('skillModal'));
      else if (!$('modal').hidden) closeDialog($('modal'), () => { document.title = originalTitle; });
    }
  });

  // Modal close buttons & backdrop clicks
  $('closeSkillModal').addEventListener('click', () => closeDialog($('skillModal')));
  $('skillModal').addEventListener('click', (e) => { if (e.target === $('skillModal')) closeDialog($('skillModal')); });
  $('closeModal').addEventListener('click', () => closeDialog($('modal'), () => { document.title = originalTitle; }));
  $('modal').addEventListener('click', (e) => { if (e.target === $('modal')) closeDialog($('modal'), () => { document.title = originalTitle; }); });

  // Lightbox controls & touch swipe
  $('closeImageViewer').addEventListener('click', () => closeDialog($('imageViewer'), () => { $('imageViewerImg').src = ''; }));
  $('previousImage').addEventListener('click', () => stepLightbox(-1));
  $('nextImage').addEventListener('click', () => stepLightbox(1));
  $('zoomImageBtn').addEventListener('click', toggleLightboxZoom);
  $('imageViewerImg').addEventListener('dblclick', toggleLightboxZoom);
  $('imageViewer').addEventListener('click', (e) => {
    if (e.target === $('imageViewer') || e.target.classList.contains('lightbox-stage')) {
      closeDialog($('imageViewer'), () => { $('imageViewerImg').src = ''; });
    }
  });

  let startX = 0;
  let dragging = false;
  const stage = document.querySelector('.lightbox-stage');
  stage.addEventListener('touchstart', (e) => {
    if (viewerList.length < 2) return;
    startX = e.touches[0].clientX;
    dragging = true;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  // Contact form submission (Formspree)
  const form = $('contactForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form.elements._gotcha.value) return;
    const submit = $('contactSubmit');
    const status = $('contactStatus');
    submit.disabled = true;
    status.style.color = 'var(--ink-muted)';
    status.textContent = 'Sending message…';
    try {
      const res = await fetch(form.action, {
        signal: window.AbortSignal?.timeout?.(20000),
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok || res.redirected || (await res.json()).ok === false) throw new Error('Request failed');
      form.reset();
      status.style.color = 'var(--success)';
      status.textContent = 'Thank you. Formspree accepted your inquiry.';
      showToast('Inquiry accepted');
    } catch {
      status.style.color = 'var(--error)';
      status.textContent = 'Unable to send right now. Please message via WhatsApp or email directly.';
    } finally {
      submit.disabled = false;
    }
  });
}

// ==========================================================================
// Initialize
// ==========================================================================
function init() {
  $('footerYear').textContent = new Date().getFullYear();
  applyTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark', false);
  updateClock();
  setInterval(updateClock, 30000);

  renderHeroAndAbout();
  renderPortfolioTabs();
  renderOverview();
  renderComparisons();
  renderHobbies();
  renderSkillsAndFeatures();
  renderServicesAndPackages();
  renderProcessAndTestimonials();
  renderTimeline();
  renderContact();
  attachImageFallbacks(document);

  bindEvents();
  const work = new URLSearchParams(location.search).get('work');
  const index = data.projects.findIndex(p => projectSlug(p[0]) === work);
  if (index >= 0) {
    openProjectModal(index, $('portfolioTabs').querySelector('button'));
    const clean = new URL(location.href);
    clean.searchParams.delete('work');
    history.replaceState(null, '', clean);
  }
  initScrollEffects();
  observeReveals();
  initCounters();

}

init();