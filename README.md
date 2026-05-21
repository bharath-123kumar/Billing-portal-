# ⚡ ApexCore Premium Billing & Checkout Portal

A pixel-perfect, highly responsive React JS checkout & order summary billing dashboard built using **Vite**, **Tailwind CSS**, and **Lucide Icons**. 

This application represents a premium enterprise checkout system, featuring robust client-side form validations, dynamic pricing plans toggle, interactive promo code/coupon selection, Apex Wallet integration, and a production-ready receipt breakdown screen.

---

## 🎨 Design & Aesthetic Tokens

The portal is built around a cohesive, premium design language featuring smooth transitions, rounded cards, and interactive hover scales:

- **Typography**: Tailored around Google's premium `Outfit` and `Inter` sans-serif font families for high readability.
- **Color Palette**:
  - **Brand**: Curated Indigo & Royal Blue (`#6366f1` / `#4f46e5`) representing trust and safety.
  - **Slate**: Rich grey slate scales (`#0f172a` to `#f8fafc`) for clean backgrounds and texts.
  - **Success/Warning**: Jade green (`#10b981`) and Amber orange (`#f59e0b`) indicating safe states.
- **Borders & Radii**: Curve tokens ranging from `8px` (`brand-sm` for inputs) to `20px` (`brand-lg` for dashboard cards) for a modern, unified dashboard feel.
- **Shadow Systems**: Smooth layered depth shadows (`shadow-card`) and ambient glassmorphic blurs (`shadow-glass`) to achieve state-of-the-art visual excellence.

---

## 🏗️ Folder Structure (GitHub Ready)

The project adheres strictly to modular, components-based software engineering principles:

```text
src/
 ├── assets/             # Logo, background, or brand assets
 ├── components/
 │    ├── common/
 │    │    ├── Button.jsx           # Reusable interactive scale button with loading state
 │    │    ├── Card.jsx             # Reusable card with hover shadow effects
 │    │    ├── InputField.jsx       # Standard form field with absolute icons and error bounds
 │    │    ├── SelectField.jsx      # Standard custom arrow drop-downs
 │    │    └── PaymentButton.jsx    # Checkout trigger with encrypted SSL badge
 │    ├── layout/
 │    │    ├── Navbar.jsx           # Sticky glassmorphic top header with hamburger menu
 │    │    ├── SearchBar.jsx        # Top real-time filter input with clear button
 │    │    └── ResponsiveLayout.jsx # Grid orchestration (12 cols on desktop, stack on mobile)
 │    └── orderSummary/
 │         ├── OrderSummaryCard.jsx # Pricing summary card, GST math, discount calculations
 │         ├── CouponCard.jsx       # Coupon accordions and dynamic promo apply/remove handlers
 │         └── WalletBalance.jsx    # Wallet switch with real-time balance deductions
 ├── utils/
 │    └── validation.js    # Regex validation logic (Indian PAN, GSTIN, global postcodes)
 ├── App.css               # Empty placeholder overrides
 ├── App.jsx               # Main state orchestrator & Checkout Success invoice modal
 ├── index.css             # Tailwind base layers, global google font imports, custom scrollbars
 └── main.jsx              # React DOM mounting
```

---

## 🌟 Interactive Checkout Features

1. **Vibrant Responsive Layout**: Smooth transition from a balanced 2-column desktop split to a single-column stacked mobile-first sheet.
2. **Interactive State Models**: All buttons, inputs, checkboxes, and accordions respond natively to hover, active focus, and loading indicators.
3. **Advanced Billing Validations**:
   - Dynamic real-time inputs.
   - Rigorous validation for Indian PAN (`[A-Z]{5}[0-9]{4}[A-Z]{1}`) and GSTIN formats.
   - Comprehensive validation for international postcodes and email configurations.
4. **Dynamic Price Math Engine**:
   - Instantly switch between plans (*Developer Pro* @ ₹4,999 vs *Enterprise Scaling* @ ₹14,999) with live feature details updating.
   - Seamlessly apply multiple active coupons (`APEXWELCOME`, `ENTERPRISE30`, `FESTIVE250`) or type them manually to instantly deduct discount amounts.
   - Toggle Apex Wallet balance (₹1,500) to apply partial deductions to the checkout subtotal.
   - Computes standard GST tax (18%) and compiles the final due in real-time.
5. **Interactive Checkout Receipt**: Complete checkout process to view a high-fidelity glassmorphic invoice summary page featuring:
   - Green animated pulse checkmark.
   - Unique generated transaction ID and live timestamps.
   - Dynamic billing address and company credentials summaries.
   - Integrated **Print Receipt** trigger to easily save a paper or PDF record.

---

## 🚀 Setting Up & Running Locally

### 1. Install Dependencies
Ensure you have [Node.js](https://nodejs.org/) installed, clone/download this repository, open your terminal inside the root folder, and run:
```bash
npm install
```

### 2. Start the Development Server
To launch the Vite development server locally, execute:
```bash
npm run dev
```
Once run, navigate to `http://localhost:5173` (or the port shown in your terminal) to explore the pixel-perfect portal!

### 3. Build for Production
To compile and build a highly compressed, optimized client-side bundle, run:
```bash
npm run build
```
This output is saved to the `/dist` directory.

---

## 🛠️ Deployment Steps

### Pushing to GitHub
Open your terminal in the project directory and execute:
```bash
# Initialize git repository
git init

# Add all project files
git add .

# Commit changes
git commit -m "feat: complete pixel-perfect billing checkout portal dashboard"

# Link your remote GitHub repository
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/figma-ui-billing-app.git

# Push code to GitHub
git push -u origin main
```

### Deploying to Vercel
You can deploy this Vite client app to Vercel in seconds:

1. **Option A: CLI Deploy**
   - Install the Vercel CLI globally: `npm install -g vercel`.
   - Run `vercel` in your project root directory and follow the interactive prompts.
   
2. **Option B: GitHub Integration**
   - Go to [Vercel Dashboard](https://vercel.com).
   - Click **Add New** -> **Project**.
   - Import your cloned GitHub repository.
   - Vercel will automatically detect **Vite** as the framework preset.
   - Click **Deploy**! Any future commits pushed to `main` will trigger automatic preview and production deployments.
