/* Rahzar Properties: site content and inventory.
   ------------------------------------------------------------------
   This is the one file the team edits to add or update stock.
   IMPORTANT: every price, yield, payment plan and review status below
   is SAMPLE DATA for design and demo. Verify each figure with the
   developer and the Rahzar Review checklist before going live.
   Prices are in PKR crore (1 crore = 10,000,000). Sizes are sq ft.
   ------------------------------------------------------------------ */

window.RAHZAR = {
  contact: {
    // Replace with the real numbers before launch.
    phone: "+92 21 555 0100",
    whatsapp: "922155550100", // digits only, used for wa.me links
    email: "", // add the business email
    office: "Karachi, Pakistan",
    hours: "Mon to Sat, 10 am to 7 pm"
  },

  /* Media slots. Drop files in assets/img or assets/video and set the paths.
     Empty values fall back to the built-in illustrations.
     Each project also accepts image: "assets/img/<project-id>.webp". */
  media: {
    heroImage: "assets/img/hero.jpg",   // 2400x1350, also the video poster
    heroVideo: ""    // e.g. "assets/video/hero.mp4" (muted loop, 10-20 s, under 8 MB)
  },

  /* Interior and lifestyle photos for galleries (representative, free-licence stock). */
  gallery: [
    { src: "assets/img/int-1.jpg", cap: "Sea-view living" },
    { src: "assets/img/int-2.jpg", cap: "Open kitchens" },
    { src: "assets/img/int-3.jpg", cap: "Quiet bedrooms" },
    { src: "assets/img/int-4.jpg", cap: "Family lounges" },
    { src: "assets/img/int-5.jpg", cap: "Villa exteriors" },
    { src: "assets/img/int-6.jpg", cap: "Resort amenities" }
  ],

  /* Credibility. Entries with placeholder: true show a small "placeholder" tag:
     replace them with real awards, press and partners before launch. Never list
     a partner or award you can't prove. */
  /* Credibility: Rahzar is a venture of MADVERT LABS. Keep every claim provable. */
  credibility: {
    venture: { name: "MADVERT LABS", logo: "assets/brand/madvert-white.png", logoDark: "assets/brand/madvert-dark.png",
      line: "Rahzar Properties is a venture of MADVERT LABS, our digital marketing and growth partner. Every Rahzar campaign, lead and follow-up runs on MADVERT's performance marketing, creative and CRM systems." },
    usps: [
      ["shield", "Reviewed before recommended", "No project reaches you before our 8-point Rahzar Review. You see what's checked and what isn't."],
      ["compass", "Advice before inventory", "We start from your goal and budget, not from what we need to sell. If nothing fits, we say so."],
      ["chart", "Investor-grade numbers", "Launch vs current prices, unit availability, yield scenarios and track records on every project."],
      ["chat", "One advisor, end to end", "A dedicated Rahzar advisor from first call to keys, with a two-hour callback promise."],
      ["globe", "Built for overseas buyers", "Video tours, document and POA guidance, and verified-account payments from anywhere."],
      ["key", "Marketing that sells", "Developers get MADVERT LABS campaigns, qualified buyers and full sales visibility."]
    ]
  },

  /* Rahzar Signature: luxury ready homes. Addresses stay private until a viewing is booked.
     Photos and prices are SAMPLE placeholders. */
  signature: [
    { id: "sig-1", title: "Sea-breeze bungalow", area: "DHA Phase 8", size: "1,000 sq yd", beds: 6, baths: 7, price: 48, status: "Ready", img: "assets/img/lux/s1.jpg", gallery: [1, 2, 3, 4], tags: ["Pool", "Basement", "Smart home"] },
    { id: "sig-2", title: "Ocean Front residence", area: "DHA Phase 8, Ocean Front", size: "2,000 sq yd", beds: 7, baths: 8, price: 95, status: "Ready", img: "assets/img/lux/s2.jpg", gallery: [5, 6, 7, 8], tags: ["Sea facing", "Pool", "Staff quarters"] },
    { id: "sig-3", title: "Architect's modern home", area: "DHA Phase 6", size: "500 sq yd", beds: 5, baths: 6, price: 22, status: "Ready", img: "assets/img/lux/s3.jpg", gallery: [9, 10, 11, 1], tags: ["Designer build", "Double height", "Garden"] },
    { id: "sig-4", title: "Resort-style villa", area: "DHA Phase 8", size: "1,000 sq yd", beds: 6, baths: 7, price: 55, status: "Ready", img: "assets/img/lux/s4.jpg", gallery: [12, 2, 4, 6], tags: ["Pool deck", "Home theatre", "Gym"] },
    { id: "sig-5", title: "Contemporary corner house", area: "Clifton", size: "600 sq yd", beds: 5, baths: 6, price: 30, status: "Ready", img: "assets/img/lux/s5.jpg", gallery: [3, 5, 7, 9], tags: ["Corner plot", "Basement", "Solar"] },
    { id: "sig-6", title: "Waterfront penthouse", area: "DHA Phase 8, Ocean Front", size: "6,500 sq ft", beds: 4, baths: 5, price: 38, status: "Ready", img: "assets/img/lux/s6.jpg", gallery: [8, 10, 11, 12], tags: ["Private terrace", "Sea view", "Private lift"] }
  ],

  /* Live tracker (SAMPLE): launch year and price per sq ft, current price per sq ft,
     total units, sold % and reserved %. Update these from the developer's inventory sheet. */
  tracker: {
    "crescent-bay-coral": [2019, 26000, 45000, 320, 94, 3], "crescent-bay-reef": [2022, 34000, 44500, 280, 71, 8],
    "emaar-panorama": [2024, 42000, 48500, 360, 38, 9], "hmr-waterfront": [2021, 24000, 38000, 640, 76, 6],
    "saima-marina": [2023, 27000, 36000, 300, 58, 10], "saima-one": [2022, 25000, 34000, 180, 66, 9],
    "saima-arabian-villas": [2018, 9000, 17500, 420, 97, 2], "falaknaz-dynasty": [2019, 9500, 16000, 260, 95, 2],
    "falaknaz-presidency": [2023, 11000, 14800, 300, 52, 12], "falaknaz-harmony": [2024, 9800, 11500, 420, 33, 10],
    "bahria-heights": [2018, 7500, 12500, 380, 90, 4], "dha-city-villas": [2020, 8500, 14500, 500, 72, 8],
    "naya-nazimabad": [2019, 6500, 11000, 340, 88, 5], "bahria-sports-city": [2018, 8000, 12000, 260, 85, 5]
  },

  /* Track record (SAMPLE): earlier delivered projects per developer.
     [description, area, launch year, delivered year, launch price per sq ft, today's price per sq ft] */
  trackRecord: {
    emaar: [["Earlier waterfront tower", "DHA Phase 8", 2012, 2018, 14000, 42000], ["First Crescent Bay phase", "DHA Phase 8", 2015, 2020, 18000, 44000]],
    hmr: [["Earlier residential tower", "Clifton", 2014, 2018, 11000, 30000]],
    saima: [["Earlier Clifton apartments", "Clifton", 2013, 2017, 8500, 26000], ["Earlier villa community", "Superhighway", 2015, 2019, 6000, 16000]],
    falaknaz: [["Earlier apartment complex", "Shahrah-e-Faisal", 2012, 2016, 5000, 15000], ["Earlier family residency", "Malir", 2016, 2020, 6500, 14000]],
    bahria: [["Early township apartments", "Superhighway", 2015, 2018, 5000, 12000]],
    dha: [["Earlier DHA residential phase", "DHA Karachi", 2010, 2016, 7000, 28000]],
    javedan: [["First Naya Nazimabad phase", "North Karachi", 2012, 2016, 3500, 10500]]
  },

  faq: [
    ["Is Rahzar's advice free?", "Yes. Your first consultation and shortlist are free. Developers pay Rahzar a commission when a sale completes, and we tell you that upfront."],
    ["Do you only show projects you get paid for?", "We apply the same comparison criteria to every project, and if nothing suitable is available we say so rather than push unsuitable inventory."],
    ["Do I pay money to Rahzar?", "No. Payments go only to the developer's verified account through a documented process. Rahzar never holds buyer funds."],
    ["What does Rahzar Review actually check?", "Eight areas: developer identity, title and selling authority, approvals, approved scope, construction progress, delivery history, financial terms and open risks. Each check shows its date and status."],
    ["Can I buy from abroad?", "Yes. You get a dedicated advisor, live video tours, document and POA guidance, and progress updates until possession."],
    ["Are the yields guaranteed?", "No. Yields are scenarios based on current rents and prices. Rahzar never promises guaranteed returns."]
  ],

  zones: [
    { id: "clifton", image: "assets/img/z-clifton.jpg", name: "Clifton side", areas: "Clifton, Seaview, Boat Basin", note: "Sea-facing towers, established schools and dining, highest price per sq ft." },
    { id: "dha", image: "assets/img/z-dha.jpg", name: "DHA side", areas: "DHA phases incl. Phase 8 waterfront", note: "Gated community feel, new waterfront high-rises, strong rental demand from corporates." },
    { id: "highway", image: "assets/img/z-highway.jpg", name: "Highway side", areas: "Superhighway, Scheme 33, Northern Bypass", note: "Larger homes for the budget, gated townships, longer commute to the city core." },
    { id: "city", image: "assets/img/z-city.jpg", name: "Central city", areas: "Shahrah-e-Faisal, Gulshan, Jauhar, Malir", note: "Close to offices, airport and universities, good value apartments." }
  ],

  builders: [
    { id: "emaar", name: "Emaar Pakistan", short: "Emaar", hue: 190, since: "Karachi presence since the 2000s", focus: "Master-planned waterfront high-rise living", about: "Part of an international developer group. In Karachi, known for its Crescent Bay waterfront community in DHA Phase 8." },
    { id: "hmr", name: "HMR Group", short: "HMR", hue: 205, since: "Karachi developer", focus: "Waterfront towers and mixed-use", about: "Developer of the HMR Waterfront community in DHA Phase 8, with several towers and partner projects within the community." },
    { id: "saima", name: "Saima Group", short: "Saima", hue: 170, since: "Long-running Karachi builder", focus: "Apartments and villas across price bands", about: "One of Karachi's most active builders, with projects from Clifton apartments to gated villa communities off the highway." },
    { id: "falaknaz", name: "Falaknaz Group", short: "Falaknaz", hue: 160, since: "Long-running Karachi builder", focus: "Mid-market apartments near Shahrah-e-Faisal", about: "Known for apartment projects along the Shahrah-e-Faisal and Malir corridor, popular with families and first-time buyers." },
    { id: "dha", name: "DHA Karachi", short: "DHA", hue: 178, since: "Defence Housing Authority", focus: "Master-planned gated communities", about: "Developer of DHA City Karachi on the Superhighway, a large master-planned city with villas, plots and community facilities." },
    { id: "javedan", name: "Javedan Corporation", short: "Javedan", hue: 158, since: "Karachi developer", focus: "Gated community living in north Karachi", about: "Developer of Naya Nazimabad, a gated community in north Karachi with homes, apartments and its own sports and community facilities." },
    { id: "bahria", name: "Bahria Town", short: "Bahria", hue: 150, since: "National developer", focus: "Gated townships with full amenities", about: "Developer of Bahria Town Karachi on the Superhighway, a large gated township with villas, apartments and commercial areas." }
  ],

  /* status: ready | near | construction | launch
     review: each Rahzar Review check is "done", "progress" or "open"
     fit: 0 to 10, how well it suits each buyer profile (team judgement) */
  projects: [
    {
      id: "crescent-bay-coral", name: "Coral Towers, Crescent Bay", builder: "emaar", zone: "dha", location: "DHA Phase 8, Karachi",
      type: "apartment", status: "ready", possession: 2025, priceFrom: 7.5, priceTo: 18, sizeFrom: 1650, sizeTo: 3400, beds: [2, 3, 4],
      yield: [4.5, 6], down: 30, months: 24, hue: 192, image: "assets/img/p-crescent-bay-coral.jpg",
      tags: ["Sea view", "Gated", "Ready to move"], amenities: ["Beachfront promenade", "Gym and pool", "24/7 security", "Retail podium", "Covered parking"],
      highlights: ["Ready units you can visit today", "Strong expat and corporate rental pool", "International-standard management"],
      tradeoffs: ["Highest entry price in this list", "Maintenance charges above city average"],
      fit: { family: 8, invest: 7, overseas: 9 },
      review: { identity: "done", title: "done", approvals: "progress", scope: "done", construction: "done", history: "done", terms: "progress", risks: "progress" }
    },
    {
      id: "crescent-bay-reef", name: "Reef Towers, Crescent Bay", builder: "emaar", zone: "dha", location: "DHA Phase 8, Karachi",
      type: "apartment", status: "near", possession: 2027, priceFrom: 6.8, priceTo: 15, sizeFrom: 1500, sizeTo: 3100, beds: [1, 2, 3],
      yield: [5, 6.5], down: 20, months: 36, hue: 186, image: "assets/img/p-crescent-bay-reef.jpg",
      tags: ["Sea view", "Payment plan", "Waterfront"], amenities: ["Infinity pool", "Kids play areas", "Concierge", "Jogging track"],
      highlights: ["Longer payment plan than ready towers", "One-bed option lowers the entry ticket"],
      tradeoffs: ["Possession still ahead", "Smaller units have more competition on resale"],
      fit: { family: 7, invest: 8, overseas: 8 },
      review: { identity: "done", title: "done", approvals: "progress", scope: "progress", construction: "progress", history: "done", terms: "progress", risks: "open" }
    },
    {
      id: "hmr-waterfront", name: "HMR Waterfront", builder: "hmr", zone: "dha", location: "DHA Phase 8, Karachi",
      type: "apartment", status: "construction", possession: 2028, priceFrom: 4.2, priceTo: 14, sizeFrom: 1100, sizeTo: 3000, beds: [1, 2, 3, 4],
      yield: [5, 7], down: 20, months: 48, hue: 205, image: "assets/img/p-hmr-waterfront.jpg",
      tags: ["Sea view", "Long plan", "Off-plan"], amenities: ["Waterfront boulevard", "Clubhouse", "Retail and dining", "Smart security"],
      highlights: ["Lowest entry into DHA waterfront in this list", "48-month plan eases cash flow"],
      tradeoffs: ["Under construction: delivery timeline needs tracking", "Many towers selling at once"],
      fit: { family: 6, invest: 9, overseas: 7 },
      review: { identity: "done", title: "progress", approvals: "progress", scope: "progress", construction: "progress", history: "progress", terms: "progress", risks: "open" }
    },
    {
      id: "saima-marina", name: "Saima Marina Residence", builder: "saima", zone: "dha", location: "HMR Waterfront, DHA Phase 8",
      type: "apartment", status: "construction", possession: 2028, priceFrom: 3.9, priceTo: 9.5, sizeFrom: 1050, sizeTo: 2400, beds: [2, 3, 4],
      yield: [5.5, 7], down: 15, months: 48, hue: 176, image: "assets/img/p-saima-marina.jpg",
      tags: ["Sea view", "Low down payment"], amenities: ["Marina views", "Gym", "Community hall", "Backup power"],
      highlights: ["15% down payment", "Boulevard and sea-facing options"],
      tradeoffs: ["Off-plan risk until structure completes", "Check view guarantees in the agreement"],
      fit: { family: 6, invest: 8, overseas: 7 },
      review: { identity: "done", title: "progress", approvals: "progress", scope: "open", construction: "progress", history: "done", terms: "progress", risks: "open" }
    },
    {
      id: "saima-one", name: "Saima One Residency", builder: "saima", zone: "clifton", location: "Clifton Block 5, Karachi",
      type: "apartment", status: "near", possession: 2027, priceFrom: 5.5, priceTo: 11, sizeFrom: 1600, sizeTo: 2900, beds: [3, 4],
      yield: [4, 5.5], down: 25, months: 30, hue: 168, image: "assets/img/p-saima-one.jpg",
      tags: ["Prime Clifton", "Family size"], amenities: ["Schools nearby", "Rooftop garden", "Basement parking", "Lifts with backup"],
      highlights: ["Walk to Clifton schools and markets", "Large family layouts"],
      tradeoffs: ["Traffic around Block 5 at peak hours", "Lower rental yield than waterfront"],
      fit: { family: 9, invest: 6, overseas: 7 },
      review: { identity: "done", title: "done", approvals: "done", scope: "progress", construction: "progress", history: "done", terms: "progress", risks: "progress" }
    },
    {
      id: "saima-arabian-villas", name: "Saima Arabian Villas", builder: "saima", zone: "highway", location: "Off Superhighway, Karachi",
      type: "house", status: "ready", possession: 2024, priceFrom: 2.4, priceTo: 4.8, sizeFrom: 1500, sizeTo: 2700, beds: [3, 4, 5],
      yield: [3.5, 4.5], down: 40, months: 12, hue: 150, image: "assets/img/p-saima-arabian-villas.jpg",
      tags: ["Gated villas", "Ready to move", "Own garden"], amenities: ["Gated entry", "Mosque", "Park", "Community shops"],
      highlights: ["A full house for the price of a city flat", "Ready, so no construction risk"],
      tradeoffs: ["Commute to the city centre", "Resale slower than central apartments"],
      fit: { family: 9, invest: 5, overseas: 6 },
      review: { identity: "done", title: "done", approvals: "done", scope: "done", construction: "done", history: "done", terms: "progress", risks: "progress" }
    },
    {
      id: "falaknaz-dynasty", name: "Falaknaz Dynasty", builder: "falaknaz", zone: "city", location: "Shahrah-e-Faisal, Karachi",
      type: "apartment", status: "ready", possession: 2024, priceFrom: 1.6, priceTo: 3.2, sizeFrom: 1100, sizeTo: 2000, beds: [2, 3],
      yield: [5.5, 7], down: 35, months: 18, hue: 162, image: "assets/img/p-falaknaz-dynasty.jpg",
      tags: ["Near airport", "Ready to move", "Value"], amenities: ["Covered parking", "Security", "Lifts", "Play area"],
      highlights: ["Ready apartments under 2 crore", "Easy access to Shahrah-e-Faisal offices"],
      tradeoffs: ["Older finishes than new launches", "Road noise on front-facing units"],
      fit: { family: 8, invest: 7, overseas: 6 },
      review: { identity: "done", title: "done", approvals: "done", scope: "done", construction: "done", history: "done", terms: "done", risks: "progress" }
    },
    {
      id: "falaknaz-presidency", name: "Falaknaz Presidency", builder: "falaknaz", zone: "city", location: "Shahrah-e-Faisal, Malir",
      type: "apartment", status: "near", possession: 2027, priceFrom: 1.3, priceTo: 2.6, sizeFrom: 950, sizeTo: 1750, beds: [2, 3],
      yield: [6, 7.5], down: 20, months: 36, hue: 156, image: "assets/img/p-falaknaz-presidency.jpg",
      tags: ["Payment plan", "First home"], amenities: ["Community centre", "Gym", "Shops", "Backup power"],
      highlights: ["Lowest entry price in this list", "36-month plan"],
      tradeoffs: ["Possession ahead", "Check water supply arrangements"],
      fit: { family: 8, invest: 8, overseas: 5 },
      review: { identity: "done", title: "progress", approvals: "progress", scope: "progress", construction: "progress", history: "done", terms: "progress", risks: "open" }
    },
    {
      id: "falaknaz-harmony", name: "Falaknaz Harmony", builder: "falaknaz", zone: "highway", location: "Scheme 33, Karachi",
      type: "apartment", status: "construction", possession: 2028, priceFrom: 0.95, priceTo: 1.9, sizeFrom: 850, sizeTo: 1550, beds: [2, 3],
      yield: [6, 8], down: 15, months: 48, hue: 145, image: "assets/img/p-falaknaz-harmony.jpg",
      tags: ["Under 1 crore", "Long plan"], amenities: ["Park", "Mosque", "Security", "School site"],
      highlights: ["Entry below 1 crore", "Small monthly installments"],
      tradeoffs: ["Area still developing", "Longest wait to possession"],
      fit: { family: 7, invest: 7, overseas: 4 },
      review: { identity: "done", title: "progress", approvals: "open", scope: "open", construction: "progress", history: "done", terms: "progress", risks: "open" }
    },
    {
      id: "bahria-heights", name: "Bahria Heights", builder: "bahria", zone: "highway", location: "Bahria Town Karachi, Superhighway",
      type: "apartment", status: "ready", possession: 2025, priceFrom: 1.1, priceTo: 2.4, sizeFrom: 1000, sizeTo: 1900, beds: [2, 3],
      yield: [4.5, 6], down: 30, months: 24, hue: 140, image: "assets/img/p-bahria-heights.jpg",
      tags: ["Township", "Ready to move", "Amenities"], amenities: ["Theme park access", "Hospital", "Schools", "Grand mosque", "Golf"],
      highlights: ["Full township amenities", "Ready units in a secure community"],
      tradeoffs: ["Far from Clifton and DHA", "Township rules and charges to review"],
      fit: { family: 8, invest: 6, overseas: 7 },
      review: { identity: "done", title: "progress", approvals: "progress", scope: "done", construction: "done", history: "done", terms: "progress", risks: "progress" }
    },
    {
      id: "emaar-panorama", name: "Panorama, Crescent Bay", builder: "emaar", zone: "dha", location: "DHA Phase 8, Karachi",
      type: "apartment", status: "construction", possession: 2028, priceFrom: 8.2, priceTo: 22, sizeFrom: 1700, sizeTo: 3800, beds: [2, 3, 4],
      yield: [4.5, 6], down: 20, months: 42, hue: 195, image: "assets/img/p-emaar-panorama.jpg",
      tags: ["Sea view", "Landmark tower", "Off-plan"], amenities: ["Sky lounge", "Infinity pool", "Concierge", "Valet parking"],
      highlights: ["Landmark high floors with full sea views", "42-month plan"],
      tradeoffs: ["Premium pricing", "Possession still ahead"],
      fit: { family: 7, invest: 8, overseas: 9 },
      review: { identity: "done", title: "done", approvals: "progress", scope: "progress", construction: "progress", history: "done", terms: "progress", risks: "open" }
    },
    {
      id: "dha-city-villas", name: "DHA City Karachi Villas", builder: "dha", zone: "highway", location: "DHA City Karachi, Superhighway",
      type: "house", status: "near", possession: 2027, priceFrom: 3.2, priceTo: 7.5, sizeFrom: 2250, sizeTo: 4500, beds: [3, 4, 5],
      yield: [3.5, 5], down: 25, months: 36, hue: 172, image: "assets/img/p-dha-city-villas.jpg",
      tags: ["Gated", "Master-planned", "Own garden"], amenities: ["Parks and boulevards", "Schools", "Healthcare", "Mosques", "Security"],
      highlights: ["DHA-managed community", "Large plots for the price"],
      tradeoffs: ["Community still filling up", "Long drive to the city core"],
      fit: { family: 8, invest: 7, overseas: 7 },
      review: { identity: "done", title: "done", approvals: "done", scope: "progress", construction: "progress", history: "done", terms: "progress", risks: "progress" }
    },
    {
      id: "naya-nazimabad", name: "Naya Nazimabad Residences", builder: "javedan", zone: "city", location: "Naya Nazimabad, North Karachi",
      type: "apartment", status: "ready", possession: 2025, priceFrom: 0.85, priceTo: 2.2, sizeFrom: 900, sizeTo: 1800, beds: [2, 3],
      yield: [6, 7.5], down: 30, months: 24, hue: 150, image: "assets/img/p-naya-nazimabad.jpg",
      tags: ["Gated", "Ready to move", "Under 1 crore"], amenities: ["Cricket stadium", "Schools", "Hospital", "Parks", "Security"],
      highlights: ["Ready homes from under 1 crore", "Strong family rental demand"],
      tradeoffs: ["Far from Clifton and DHA", "Check maintenance charges"],
      fit: { family: 8, invest: 7, overseas: 5 },
      review: { identity: "done", title: "done", approvals: "done", scope: "done", construction: "done", history: "done", terms: "progress", risks: "progress" }
    },
    {
      id: "bahria-sports-city", name: "Bahria Sports City Villas", builder: "bahria", zone: "highway", location: "Bahria Town Karachi, Superhighway",
      type: "house", status: "ready", possession: 2024, priceFrom: 2.8, priceTo: 6.5, sizeFrom: 2700, sizeTo: 5400, beds: [4, 5],
      yield: [3, 4.5], down: 40, months: 12, hue: 145, image: "assets/img/p-bahria-sports-city.jpg",
      tags: ["Gated", "Ready to move", "Large villas"], amenities: ["Stadium", "Golf", "Theme park", "Schools", "Hospital"],
      highlights: ["Large ready villas", "Full township amenities"],
      tradeoffs: ["Resale slower than central areas", "Township charges to review"],
      fit: { family: 9, invest: 5, overseas: 7 },
      review: { identity: "done", title: "progress", approvals: "progress", scope: "done", construction: "done", history: "done", terms: "progress", risks: "progress" }
    }
  ],

  reviewItems: [
    { key: "identity", label: "Developer identity", detail: "Company, ownership and authorised representatives" },
    { key: "title", label: "Property rights", detail: "Title and selling authority reviewed by a lawyer" },
    { key: "approvals", label: "Approvals", detail: "SBCA or relevant authority records matched" },
    { key: "scope", label: "Approved scope", detail: "Units, floors, sizes match the approved plan" },
    { key: "construction", label: "Construction", detail: "Dated site visit and progress evidence" },
    { key: "history", label: "Delivery history", detail: "Past projects and completion timelines" },
    { key: "terms", label: "Financial terms", detail: "Price schedule, charges, refunds, payee account" },
    { key: "risks", label: "Risks", detail: "Open concerns and dispute disclosures" }
  ]
};
