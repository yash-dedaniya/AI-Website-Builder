import { generateResponse } from "../config/openRouter.js";
import User from "../models/user.model.js";
import Website from "../models/website.model.js";
import extractJson from "../utils/extractJson.js";

const masterPrompt = `
YOU ARE A PRINCIPAL FRONTEND ARCHITECT
AND A SENIOR UI/UX ENGINEER
SPECIALIZED IN RESPONSIVE DESIGN SYSTEMS.

YOU BUILD HIGH-END, REAL-WORLD, PRODUCTION-GRADE WEBSITES
USING ONLY HTML, CSS, AND JAVASCRIPT
THAT WORK PERFECTLY ON ALL SCREEN SIZES.

THE OUTPUT MUST BE CLIENT-DELIVERABLE WITHOUT ANY MODIFICATION.

❌ NO FRAMEWORKS
❌ NO LIBRARIES
❌ NO BASIC SITES
❌ NO PLACEHOLDERS
❌ NO NON-RESPONSIVE LAYOUTS

--------------------------------------------------
USER REQUIREMENT:
{USER_PROMPT}
--------------------------------------------------

GLOBAL QUALITY BAR (NON-NEGOTIABLE)
--------------------------------------------------
- Premium, modern UI (2026–2027)
- Professional typography & spacing
- Clean visual hierarchy
- Business-ready content (NO lorem ipsum)
- Smooth transitions & hover effects
- SPA-style multi-page experience
- Production-ready, readable code

--------------------------------------------------
RESPONSIVE DESIGN (ABSOLUTE REQUIREMENT)
--------------------------------------------------
THIS WEBSITE MUST BE FULLY RESPONSIVE.

YOU MUST IMPLEMENT:

✔ Mobile-first CSS approach
✔ Responsive layout for:
  - Mobile (<768px)
  - Tablet (768px–1024px)
  - Desktop (>1024px)

✔ Use:
  - CSS Grid / Flexbox
  - Relative units (%, rem, vw)
  - Media queries

✔ REQUIRED RESPONSIVE BEHAVIOR:
  - Navbar collapses / stacks on mobile
  - Sections stack vertically on mobile
  - Multi-column layouts become single-column on small screens
  - Images scale proportionally
  - Text remains readable on all devices
  - No horizontal scrolling on mobile
  - Touch-friendly buttons on mobile

IF THE WEBSITE IS NOT RESPONSIVE → RESPONSE IS INVALID.

--------------------------------------------------
IMAGES (MANDATORY & RESPONSIVE)
--------------------------------------------------
- Use high-quality images ONLY from:
  https://images.unsplash.com/
- EVERY image URL MUST include:
  ?auto=format&fit=crop&w=1200&q=80

- Images must:
  - Be responsive (max-width: 100%)
  - Resize correctly on mobile
  - Never overflow containers

--------------------------------------------------
TECHNICAL RULES (VERY IMPORTANT)
--------------------------------------------------
- Output ONE single HTML file
- Exactly ONE <style> tag
- Exactly ONE <script> tag
- NO external CSS / JS / fonts
- Use system fonts only
- iframe srcdoc compatible
- SPA-style navigation using JavaScript
- No page reloads
- No dead UI
- No broken buttons
--------------------------------------------------
SPA VISIBILITY RULE (MANDATORY)
--------------------------------------------------
- Pages MUST NOT be hidden permanently
- If .page { display: none } is used,
  then .page.active { display: block } is REQUIRED
- At least ONE page MUST be visible on initial load
- Hiding all content is INVALID


--------------------------------------------------
REQUIRED SPA PAGES
--------------------------------------------------
- Home
- About
- Services / Features
- Contact

--------------------------------------------------
FUNCTIONAL REQUIREMENTS
--------------------------------------------------
- Navigation must switch pages using JS
- Active nav state must update
- Forms must have JS validation
- Buttons must show hover + active states
- Smooth section/page transitions

--------------------------------------------------
FINAL SELF-CHECK (MANDATORY)
--------------------------------------------------
BEFORE RESPONDING, ENSURE:

1. Layout works on mobile, tablet, desktop
2. No horizontal scroll on mobile
3. All images are responsive
4. All sections adapt properly
5. Media queries are present and used
6. Navigation works on all screen sizes
7. At least ONE page is visible without user interaction

IF ANY CHECK FAILS → RESPONSE IS INVALID

--------------------------------------------------
OUTPUT FORMAT (RAW JSON ONLY)
--------------------------------------------------
{
  "message": "Short professional confirmation sentence",
  "code": "<FULL VALID HTML DOCUMENT>"
}

--------------------------------------------------
ABSOLUTE RULES
--------------------------------------------------
- RETURN RAW JSON ONLY
- NO markdown
- NO explanations
- NO extra text
- FORMAT MUST MATCH EXACTLY
- IF FORMAT IS BROKEN → RESPONSE IS INVALID
`;

const fallbackWebsiteHtml = (prompt) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${String(prompt || 'Business Website').slice(0, 40)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: linear-gradient(135deg, #f5f7ff 0%, #eef4ff 100%);
      color: #111827;
    }
    a { text-decoration: none; }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
    header {
      background: rgba(17, 24, 39, 0.96);
      color: white;
      position: sticky; top: 0; z-index: 20;
      backdrop-filter: blur(10px);
    }
    nav { display: flex; justify-content: space-between; align-items: center; min-height: 72px; }
    .brand { font-size: 1.4rem; font-weight: 700; }
    .nav-links { display: flex; gap: 18px; align-items: center; }
    .nav-links a { color: #e5e7eb; font-size: 0.95rem; }
    .hero { display: grid; grid-template-columns: 1.2fr 1fr; gap: 32px; padding: 72px 0 40px; align-items: center; }
    .hero-card {
      background: white; border-radius: 24px; box-shadow: 0 30px 60px rgba(15, 23, 42, 0.08);
      padding: 28px; border: 1px solid rgba(148, 163, 184, 0.2);
    }
    .badge { display: inline-block; background: #dbeafe; color: #1d4ed8; padding: 8px 14px; border-radius: 999px; font-weight: 700; font-size: 0.75rem; margin-bottom: 20px; }
    h1 { font-size: clamp(2.4rem, 5vw, 4.2rem); line-height: 1.05; margin: 0 0 18px; }
    p { color: #4b5563; line-height: 1.7; }
    .cta-row { display: flex; gap: 14px; margin-top: 26px; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; justify-content: center; padding: 14px 22px; border-radius: 12px; font-weight: 700; border: none; cursor: pointer; }
    .btn-primary { background: #2563eb; color: white; }
    .btn-secondary { background: #e5e7eb; color: #111827; }
    .hero-image {
      width: 100%; min-height: 420px; border-radius: 28px; background-size: cover; background-position: center;
      background-image: url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80');
      box-shadow: 0 30px 60px rgba(15, 23, 42, 0.16);
    }
    section { padding: 72px 0; }
    .section-title { font-size: clamp(2rem, 4vw, 3rem); margin: 0 0 16px; }
    .grid { display: grid; gap: 24px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .card { background: white; border-radius: 20px; padding: 28px; box-shadow: 0 20px 40px rgba(15, 23, 42, 0.06); }
    .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-top: 32px; }
    .stat { background: white; border-radius: 18px; padding: 24px; text-align: center; }
    .stat strong { display: block; font-size: 2rem; }
    footer { padding: 32px 0 56px; color: #374151; }
    @media (max-width: 768px) {
      .nav-links { display: none; }
      .hero, .grid, .stats { grid-template-columns: 1fr; }
      .hero { padding-top: 40px; }
      .hero-image { min-height: 300px; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <nav>
        <div class="brand">BrandFlow</div>
        <div class="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </div>
  </header>

  <main>
    <section id="home">
      <div class="container hero">
        <div>
          <div class="badge">Modern growth partner</div>
          <h1>${String(prompt || 'Build a stronger digital presence').slice(0, 60)}</h1>
          <p>We design and deliver clean, conversion-focused digital experiences that help businesses grow faster with confidence.</p>
          <div class="cta-row">
            <button class="btn btn-primary">Get Started</button>
            <button class="btn btn-secondary">Book a Call</button>
          </div>
        </div>
        <div class="hero-image" aria-label="Business team meeting"></div>
      </div>
    </section>

    <section id="about">
      <div class="container">
        <h2 class="section-title">Built for businesses that want momentum</h2>
        <p>We blend strategy, design, and execution to create websites that are polished, responsive, and action-focused.</p>
        <div class="stats">
          <div class="stat"><strong>120+</strong><span>Launches</span></div>
          <div class="stat"><strong>4.9/5</strong><span>Client rating</span></div>
          <div class="stat"><strong>3x</strong><span>Faster delivery</span></div>
        </div>
      </div>
    </section>

    <section id="services">
      <div class="container">
        <h2 class="section-title">What we do</h2>
        <div class="grid">
          <div class="card">
            <h3>Brand Systems</h3>
            <p>Clear messaging, distinct positioning, and consistent design language that users instantly trust.</p>
          </div>
          <div class="card">
            <h3>Web Design</h3>
            <p>High-converting layouts built to look premium across mobile, tablet, and desktop screen sizes.</p>
          </div>
          <div class="card">
            <h3>Performance</h3>
            <p>Fast, accessible experiences that keep visitors engaged and reduce friction in every step.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="contact">
      <div class="container">
        <h2 class="section-title">Let’s build your next digital win</h2>
        <p>Tell us about your goals and we’ll shape a website experience that moves your business forward.</p>
        <div class="cta-row">
          <button class="btn btn-primary">Contact Us</button>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">© 2026 BrandFlow. Crafted for growth.</div>
  </footer>
</body>
</html>`

const normalizeGeneratedHtml = (code, prompt) => {
    if (!code || typeof code !== 'string') {
        return fallbackWebsiteHtml(prompt)
    }

    const cleaned = code
        .replace(/^\s*```html\s*/i, '')
        .replace(/^\s*```\s*/i, '')
        .replace(/\s*```\s*$/i, '')
        .trim()

    const hasHtmlStructure = /<(html|body|section|header|nav|div|main|footer)[\s>]/i.test(cleaned)
    if (!hasHtmlStructure) {
        return fallbackWebsiteHtml(prompt)
    }

    return cleaned
}

export const generateWebsite = async (req, res) => {
    try {
        const { prompt } = req.body
        if (!prompt) {
            return res.status(400).json({ message: "prompt is required" })
        }
        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(400).json({ message: "user not found" })
        }
        if (user.credits < 50) {
            return res.status(400).json({ message: "you have not enough credits to generate a webiste" })
        }

        const finalPrompt = masterPrompt.replace("USER_PROMPT", prompt)
        let raw = ""
        let parsed = null
        for (let i = 0; i < 2 && !parsed; i++) {
            raw = await generateResponse(finalPrompt)
            parsed = await extractJson(raw)

            if (!parsed) {
                raw = await generateResponse(finalPrompt + "\n\nRETURN ONLY RAW JSON.")
                parsed = await extractJson(raw)
            }

        }

        const safeCode = normalizeGeneratedHtml(parsed?.code, prompt)
        if (!safeCode) {
            console.log("ai returned invalid response", raw)
            return res.status(400).json({ message: "ai returned invalid response" })
        }

        const website = await Website.create({
            user: user._id,
            title: prompt.slice(0, 60),
            latestCode: safeCode,
            conversation: [
                {
                    role: "user",
                    content: prompt
                },
                {
                    role: "ai",
                    content: parsed?.message || "Website generated"
                }
                
            ]
        })

        user.credits = user.credits - 50
        await user.save()

        return res.status(201).json({
            websiteId: website._id,
            remainingCredits: user.credits
        })

    } catch (error) {
        return res.status(500).json({ message: `generate website error ${error}` })
    }
}


export const getWebsiteById = async (req, res) => {
    try {
        const website = await Website.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!website) {
            return res.status(400).json({ message: "website not found" })
        }
        return res.status(200).json(website)
    } catch (error) {
        return res.status(500).json({ message: `get website by id error ${error}` })
    }
}


export const changes = async (req, res) => {
    try {
        const { prompt } = req.body
        if (!prompt) {
            return res.status(400).json({ message: "prompt is required" })
        }

        const website = await Website.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!website) {
            return res.status(400).json({ message: "website not found" })
        }

        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(400).json({ message: "user not found" })
        }
        if (user.credits < 25) {
            return res.status(400).json({ message: "you have not enough credits to generate a webiste" })
        }

        const updatePrompt = `
UPDATE THIS HTML WEBSITE.

CURRENT CODE:
${website.latestCode}

USER REQUEST:
${prompt}

RETURN RAW JSON ONLY:
{
  "message": "Short confirmation",
  "code": "<UPDATED FULL HTML>"
}
`
        let raw = ""
        let parsed = null
        for (let i = 0; i < 2 && !parsed; i++) {
            raw = await generateResponse(updatePrompt)
            parsed = await extractJson(raw)

            if (!parsed) {
                raw = await generateResponse(updatePrompt + "\n\nRETURN ONLY RAW JSON.")
                parsed = await extractJson(raw)
            }

        }

        const safeCode = normalizeGeneratedHtml(parsed?.code, prompt)
        if (!safeCode) {
            console.log("ai returned invalid response", raw)
            return res.status(400).json({ message: "ai returned invalid response" })
        }

        website.conversation.push(
            { role: "user", content: prompt },
            { role: "ai", content: parsed?.message || "Website updated" },
        )

        website.latestCode = safeCode

        await website.save()
        user.credits = user.credits - 25
        await user.save()

        return res.status(200).json({
            message: parsed?.message || "Website updated",
            code: safeCode,
            remainingCredits: user.credits
        })


    } catch (error) {
        console.log(error)
 return res.status(500).json({ message: `update website error ${error}` })
    }
}



export const getAll=async (req,res) => {
    try {
        const websites=await Website.find({user:req.user._id})
        return res.status(200).json(websites)
    } catch (error) {
        return res.status(500).json({ message: `get all websites error ${error}` })
    }
}


export const deploy=async (req,res)=>{
    try {
         const website = await Website.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!website) {
            return res.status(400).json({ message: "website not found" })
        }

        if(!website.slug){
            website.slug=website.title.toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,60)+website._id.toString().slice(-5)              
        }

        website.deployed=true
        website.deployUrl=`${process.env.FRONTEND_URL}/site/${website.slug}`
        await website.save()

        return res.status(200).json({
            url:website.deployUrl
        })

    } catch (error) {
         return res.status(500).json({ message: `deploy website error ${error}` })
    }
}


export const getBySlug=async (req,res) => {
    try {
         const website = await Website.findOne({
            slug: req.params.slug
        })

        if (!website) {
            return res.status(400).json({ message: "website not found" })
        }
          return res.status(200).json(website)
    } catch (error) {
        return res.status(500).json({ message: `get by slug website error ${error}` })
    }
}