const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function createWebpFromSvg(svgString, outputPath, width, height) {
  const buffer = Buffer.from(svgString);
  await sharp(buffer)
    .resize(width, height)
    .webp({ quality: 90 })
    .toFile(outputPath);
  console.log(`Generated: ${outputPath}`);
}

async function run() {
  const imagesDir = path.join(__dirname, '..', 'public', 'images');
  if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });

  // 1. Hero Dark (Cinematic studio silhouette with warm orange rim light & grain)
  const heroDarkSvg = `
    <svg width="1000" height="1200" viewBox="0 0 1000 1200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="rimGlow" cx="65%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#FF6A1A" stop-opacity="0.6"/>
          <stop offset="40%" stop-color="#FF6A1A" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="#161616" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#323232"/>
          <stop offset="50%" stop-color="#202020"/>
          <stop offset="100%" stop-color="#181818"/>
        </linearGradient>
        <linearGradient id="faceGrad" x1="30%" y1="10%" x2="80%" y2="90%">
          <stop offset="0%" stop-color="#d49b78"/>
          <stop offset="60%" stop-color="#8c5839"/>
          <stop offset="100%" stop-color="#361f12"/>
        </linearGradient>
      </defs>
      <rect width="1000" height="1200" fill="transparent"/>
      <circle cx="600" cy="450" r="450" fill="url(#rimGlow)"/>
      
      <!-- Shoulders & Torso -->
      <path d="M 150 1200 Q 220 780 440 700 Q 550 670 650 710 Q 820 780 880 1200 Z" fill="url(#bodyGrad)" stroke="#FF6A1A" stroke-width="2" stroke-opacity="0.4"/>
      
      <!-- Jacket Collar detail -->
      <path d="M 440 700 L 520 880 L 600 700" stroke="#FF6A1A" stroke-width="3" fill="none" opacity="0.6"/>

      <!-- Neck -->
      <rect x="490" y="550" width="100" height="150" rx="20" fill="#7a4b2e" />

      <!-- Head / Face Silhouette -->
      <ellipse cx="540" cy="440" rx="140" ry="180" fill="url(#faceGrad)"/>
      
      <!-- Hair & Stylized Edge -->
      <path d="M 390 420 Q 400 240 540 230 Q 680 240 690 400 Q 670 300 540 280 Q 430 300 390 420 Z" fill="#151515"/>

      <!-- Glasses / Aesthetic Touch -->
      <rect x="450" y="410" width="75" height="42" rx="14" fill="none" stroke="#FF6A1A" stroke-width="4" opacity="0.9"/>
      <rect x="555" y="410" width="75" height="42" rx="14" fill="none" stroke="#FF6A1A" stroke-width="4" opacity="0.9"/>
      <line x1="525" y1="430" x2="555" y2="430" stroke="#FF6A1A" stroke-width="4"/>

      <!-- Subtle studio rim light highlight on jaw -->
      <path d="M 430 450 Q 540 620 650 460" fill="none" stroke="#FF8A3D" stroke-width="5" opacity="0.7"/>
    </svg>
  `;
  await createWebpFromSvg(heroDarkSvg, path.join(imagesDir, 'hero-dark.webp'), 1000, 1200);

  // 2. Hero Light (Warm daylight studio aesthetic)
  const heroLightSvg = `
    <svg width="1000" height="1200" viewBox="0 0 1000 1200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="rimGlowLight" cx="65%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#F25C05" stop-opacity="0.35"/>
          <stop offset="50%" stop-color="#F6F3EE" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#F6F3EE" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="bodyGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2a2826"/>
          <stop offset="100%" stop-color="#1a1918"/>
        </linearGradient>
      </defs>
      <rect width="1000" height="1200" fill="transparent"/>
      <circle cx="600" cy="450" r="450" fill="url(#rimGlowLight)"/>
      <path d="M 150 1200 Q 220 780 440 700 Q 550 670 650 710 Q 820 780 880 1200 Z" fill="url(#bodyGradLight)"/>
      <rect x="490" y="550" width="100" height="150" rx="20" fill="#99603d"/>
      <ellipse cx="540" cy="440" rx="140" ry="180" fill="#d99a75"/>
      <path d="M 390 420 Q 400 240 540 230 Q 680 240 690 400 Q 670 300 540 280 Q 430 300 390 420 Z" fill="#202020"/>
      <rect x="450" y="410" width="75" height="42" rx="14" fill="none" stroke="#F25C05" stroke-width="4"/>
      <rect x="555" y="410" width="75" height="42" rx="14" fill="none" stroke="#F25C05" stroke-width="4"/>
      <line x1="525" y1="430" x2="555" y2="430" stroke="#F25C05" stroke-width="4"/>
    </svg>
  `;
  await createWebpFromSvg(heroLightSvg, path.join(imagesDir, 'hero-light.webp'), 1000, 1200);

  // Project cards SVGs
  // Escape XML entities
  const escapeXml = (str) =>
    str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

  const projects = [
    { name: 'kronos-cover.webp', title: 'KRONOS HOROLOGY', sub: 'Swiss Luxury Microbrand Flagship', bg: '#1c1b18', accent: '#FF6A1A' },
    { name: 'kronos-hero.webp', title: 'KRONOS 3D ENGINE', sub: 'Sub-second luxury configurator', bg: '#181716', accent: '#FF7A2E' },
    { name: 'vela-cover.webp', title: 'VELA AURA', sub: 'Architectural Lighting Studio', bg: '#1c1f22', accent: '#FF8A3D' },
    { name: 'vela-hero.webp', title: 'VELA LIGHT LAB', sub: 'Light shader and spatial specifications', bg: '#17191b', accent: '#FF8A3D' },
    { name: 'nexis-cover.webp', title: 'NEXIS AI', sub: 'Interactive Node Workflow Engine', bg: '#191b22', accent: '#FF6A1A' },
    { name: 'nexis-hero.webp', title: 'NEXIS LABS', sub: 'SaaS Platform and Waitlist Architecture', bg: '#15171d', accent: '#FF6A1A' },
    { name: 'devgrids-cover.webp', title: 'DEVGRIDS OS', sub: 'Agency Client Hub and Operations', bg: '#1e1c1b', accent: '#FF7A2E' },
    { name: 'devgrids-hero.webp', title: 'DEVGRIDS PORTAL', sub: 'Automated milestone delivery', bg: '#1a1817', accent: '#FF7A2E' },
    { name: 'lumina-cover.webp', title: 'LUMINA SOUND', sub: 'Modular Web Audio Synthesizer', bg: '#221919', accent: '#F25C05' },
    { name: 'lumina-hero.webp', title: 'LUMINA DSP', sub: 'Realtime Web Audio worklet graphs', bg: '#1c1515', accent: '#F25C05' },
    { name: 'forma-cover.webp', title: 'FORMA COPENHAGEN', sub: 'Nordic Architectural Practice', bg: '#1a1b1c', accent: '#FF8A3D' },
    { name: 'forma-hero.webp', title: 'FORMA PORTFOLIO', sub: 'Minimalist editorial showcase', bg: '#151617', accent: '#FF8A3D' },
  ];

  for (const p of projects) {
    const svg = `
      <svg width="1200" height="800" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
        <rect width="1200" height="800" fill="${p.bg}"/>
        <circle cx="950" cy="200" r="350" fill="${p.accent}" opacity="0.15"/>
        <circle cx="200" cy="700" r="280" fill="${p.accent}" opacity="0.1"/>
        
        <!-- Grid lines -->
        <line x1="80" y1="80" x2="1120" y2="80" stroke="#ffffff" stroke-opacity="0.08" stroke-dasharray="6 6"/>
        <line x1="80" y1="720" x2="1120" y2="720" stroke="#ffffff" stroke-opacity="0.08" stroke-dasharray="6 6"/>
        <line x1="80" y1="80" x2="80" y2="720" stroke="#ffffff" stroke-opacity="0.08" stroke-dasharray="6 6"/>
        <line x1="1120" y1="80" x2="1120" y2="720" stroke="#ffffff" stroke-opacity="0.08" stroke-dasharray="6 6"/>
        
        <!-- Graphic card preview -->
        <rect x="180" y="160" width="840" height="480" rx="24" fill="#242424" stroke="#ffffff" stroke-opacity="0.12"/>
        
        <!-- Accent pill badge -->
        <rect x="230" y="210" width="160" height="34" rx="17" fill="${p.accent}" opacity="0.2"/>
        <text x="250" y="232" font-family="monospace" font-size="13" font-weight="bold" fill="${p.accent}" letter-spacing="2">CASE STUDY</text>
        
        <!-- Big text -->
        <text x="230" y="320" font-family="sans-serif" font-size="52" font-weight="bold" fill="#ffffff" letter-spacing="-1">${p.title}</text>
        <text x="230" y="370" font-family="sans-serif" font-size="22" fill="#a0a0a0">${p.sub}</text>
        
        <!-- Abstract UI lines -->
        <rect x="230" y="440" width="300" height="12" rx="6" fill="#ffffff" opacity="0.2"/>
        <rect x="230" y="470" width="460" height="12" rx="6" fill="#ffffff" opacity="0.12"/>
        <rect x="230" y="500" width="220" height="12" rx="6" fill="#ffffff" opacity="0.08"/>
        
        <!-- Metric badge -->
        <rect x="740" y="430" width="220" height="110" rx="16" fill="#1b1b1b" stroke="${p.accent}" stroke-opacity="0.4"/>
        <text x="770" y="480" font-family="sans-serif" font-size="34" font-weight="bold" fill="${p.accent}">+100%</text>
        <text x="770" y="510" font-family="monospace" font-size="12" fill="#888888" letter-spacing="1">PERFORMANCE</text>
      </svg>
    `;
    await createWebpFromSvg(svg, path.join(imagesDir, 'projects', p.name), 1200, 800);
  }

  // Journal covers
  const journals = [
    { name: 'antigravity-cover.webp', title: 'Building Faster with Antigravity', tag: 'WORKFLOW AND AGENTS' },
    { name: 'agency-cover.webp', title: 'Running an Agency at 22', tag: 'LESSONS AND BUSINESS' },
    { name: 'design-cover.webp', title: 'From Blank Page to Launch', tag: 'DESIGN AND PROCESS' },
  ];

  for (const j of journals) {
    const svg = `
      <svg width="1200" height="700" viewBox="0 0 1200 700" xmlns="http://www.w3.org/2000/svg">
        <rect width="1200" height="700" fill="#181818"/>
        <circle cx="600" cy="350" r="300" fill="#FF6A1A" opacity="0.12"/>
        <rect x="60" y="60" width="1080" height="580" rx="20" fill="#242424" stroke="#ffffff" stroke-opacity="0.08"/>
        <rect x="120" y="140" width="180" height="32" rx="16" fill="#FF6A1A" opacity="0.2"/>
        <text x="140" y="161" font-family="monospace" font-size="12" font-weight="bold" fill="#FF6A1A" letter-spacing="2">${j.tag}</text>
        <text x="120" y="270" font-family="sans-serif" font-size="56" font-weight="bold" fill="#ffffff" letter-spacing="-1.5">${j.title}</text>
        <text x="120" y="340" font-family="sans-serif" font-size="24" fill="#a0a0a0">Deep technical craft, real production experiments, and studio insights.</text>
        <line x1="120" y1="420" x2="1000" y2="420" stroke="#ffffff" stroke-opacity="0.08"/>
        <text x="120" y="500" font-family="monospace" font-size="16" fill="#FF8A3D">RIHAL AHMED JOURNAL — ISSUE #01</text>
      </svg>
    `;
    await createWebpFromSvg(svg, path.join(imagesDir, 'journal', j.name), 1200, 700);
  }

  // Testimonials avatars
  const avatars = [
    { name: 'marc.webp', initial: 'M', bg: '#2f2723' },
    { name: 'david.webp', initial: 'D', bg: '#232a2f' },
    { name: 'elena.webp', initial: 'E', bg: '#2b232f' },
  ];

  for (const a of avatars) {
    const svg = `
      <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" rx="100" fill="${a.bg}"/>
        <circle cx="100" cy="100" r="85" fill="#FF6A1A" opacity="0.2"/>
        <text x="100" y="125" font-family="sans-serif" font-size="70" font-weight="bold" fill="#ffffff" text-anchor="middle">${a.initial}</text>
      </svg>
    `;
    await createWebpFromSvg(svg, path.join(imagesDir, 'testimonials', a.name), 200, 200);
  }

  console.log('All image assets created successfully!');
}

run().catch(console.error);
