# Crisp&Co. Sanity CMS Studio

This is the admin dashboard for the Crisp&Co. website.
From here you can manage Snikks flavors, prices, images, and site-wide settings.

---

## First-Time Setup (do this once)

### 1. Create a free Sanity account
Go to https://www.sanity.io and sign up (free).

### 2. Create a new project
- Click "Create new project"
- Name it: `crispnco`
- Choose dataset: `production`
- Copy your **Project ID** (looks like: `abc12def`)

### 3. Add Project ID to both env files

**In `studio/.env`:**
```
SANITY_STUDIO_PROJECT_ID=your_project_id_here
SANITY_STUDIO_DATASET=production
```

**In the main app's `.env.local`:**
```
VITE_SANITY_PROJECT_ID=your_project_id_here
VITE_SANITY_DATASET=production
```

### 4. Install studio dependencies
```
cd studio
npm install
```

### 5. Run the studio locally
```
npm run dev
```
Opens at http://localhost:3333

### 6. Add your first flavors
- Click "Snikks Flavors" in the left panel
- Click "+ Create" to add a new flavor
- Fill in name, tagline, price, image, colors, tasting notes
- Click Publish

The website will automatically show the new content.

---

## Deploy the Studio Online (optional, for team access)
```
npm run deploy
```
This publishes the admin panel to `https://crispnco.sanity.studio`
so your team can log in from any browser without running it locally.

---

## What the Admin Can Change

| Section | What you can edit |
|---------|------------------|
| 🌶️ Snikks Flavors | Name, tagline, image, price, colors, tasting notes, pairings, display order, show/hide |
| ⚙️ Site Settings | Hero headline, contact email/phone, WhatsApp number, FSSAI number |

---

## Notes
- Changes go live on the website within ~60 seconds (CDN cache).
- If Sanity is unavailable, the website automatically uses the hardcoded local data — so the site never goes down.
