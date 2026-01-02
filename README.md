# RelativVR Explorer 🚀

A sleek, immersive web app that lets anyone crank up to relativistic speeds and watch the universe go absolutely nuts in real-time. Experience special relativity effects through interactive 3D visualization - length contraction, relativistic aberration, Doppler shift, and time dilation all rendered accurately in your browser.

## Core Concept

Users control velocity (0 to 0.99999c) via slider or "thrust" button. The view is first-person "cockpit" style: You're flying through scenes, and everything warps correctly per special relativity.

### Key Effects (All Accurate Lorentz Transformations)

- **Length Contraction**: Objects ahead squash flat in motion direction
- **Relativistic Aberration**: Stars/light bunch forward into a bright beam; behind spreads out/darkens. Side objects warp weirdly (Terrell rotation – spheres look rotated!)
- **Doppler Shift**: Blueshift ahead (stars go UV/X-ray white-hot), redshift behind (deep red/infrared dim)
- **Time Dilation**: HUD shows your proper time vs Earth time ticking slower
- **Searchlight Beaming**: Your "headlight" beam narrows insanely

This isn't diagrams – it's playable. Crank to 0.99c and the forward view becomes a tunneling white-hot abyss while behind is black void.

## Features Roadmap

### ✅ Basic Mode (MVP)
- [x] Starfield background
- [x] Velocity slider
- [x] Aberration + Doppler on stars
- [x] HUD with v, gamma, proper time

### 🚧 Full Effects (In Progress)
- [ ] Length contraction on 3D objects (buildings, spaceships)
- [ ] Terrell rotation for passing objects
- [ ] Multiple scenes:
  - Starfield cruise
  - Fly through relativistic city (skyscrapers squash/rotate)
  - Twin paradox demo (accelerate out, turn around, return – watch clocks)
  - Particle beam view

### 🔮 AI Co-Pilot (Planned)
- Sidebar chat: "Why is everything rotating?" → AI explains Terrell effect
- "Make it trippier" → AI suggests velocity/scenes
- Prompt with current v/gamma for accurate explanations (Grok/OpenAI API)

### 🔮 User Features with Better Auth (Planned)
- Sign up/login (email + Google)
- Save custom velocity presets/scenes
- Share public links (e.g., "My 0.995c city fly-through")
- Gallery of community shares

### 🎨 Polish (Planned)
- Export GIF/video of flight
- Dark cosmic theme enhancements
- Subtle engine hum sound that Doppler-shifts

## Tech Stack

- **Next.js 16** (App Router, TypeScript) – deploy Vercel free
- **React Three Fiber** + **Drei** – 3D rendering
- **Three.js** – WebGL engine
- **Better Auth** – Authentication (email/password + Google)
- **Prisma** – Database ORM
- **Tailwind CSS** – Styling

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Set up Prisma (when ready)
npx prisma init
npx prisma migrate dev

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Core Math

All relativity calculations are in `utils/relativity.ts`:

- `getGamma(v)` - Lorentz factor
- `aberrationAngle(thetaRest, v)` - Relativistic aberration
- `dopplerFactor(thetaPrime, v)` - Doppler shift
- `lengthContraction(v)` - Length contraction factor
- `terrellRotation(thetaRest, v)` - Terrell rotation
- `properTime(coordinateTime, v)` - Time dilation

### References

- Terrell, J. (1959). "Invisibility of the Lorentz Contraction" - Physical Review
- Standard Lorentz transformation formulas
- Relativistic Doppler effect equations

## Development

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Lint
npm run lint
```

## Project Structure

```
relativvr-explorer/
├── app/              # Next.js app router
│   ├── page.tsx      # Main page
│   └── layout.tsx    # Root layout
├── components/       # React components
│   ├── RelativisticScene.tsx  # 3D scene with relativity effects
│   ├── VelocityControl.tsx    # Velocity slider/controls
│   └── HUD.tsx                # Heads-up display
├── utils/            # Utilities
│   └── relativity.ts # Special relativity math
└── prisma/           # Database schema (when set up)
```

## Contributing

This is a portfolio project showcasing:
- Special relativity mathematics
- Modern WebGL/Three.js
- Next.js App Router
- TypeScript
- Real-time 3D graphics

## License

MIT

---

Built with ❤️ to make special relativity accessible and mind-bending.
