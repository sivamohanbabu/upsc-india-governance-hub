export const UPSC_STAGES = [
  {
    stage: "Stage 1: Preliminary Examination",
    type: "Objective Screening (Not counted in final merit)",
    papers: [
      { name: "Paper I: General Studies (GS)", marks: "200 Marks (100 Qs · 2 hrs)", focus: "Current events, History, Geography, Polity & Governance, Economy, Environment, General Science" },
      { name: "Paper II: CSAT", marks: "200 Marks (80 Qs · 2 hrs · 33% Qualifying)", focus: "Comprehension, Logical Reasoning, Analytical Ability, Numeracy & Data Interpretation" }
    ]
  },
  {
    stage: "Stage 2: Main Examination",
    type: "Descriptive Written (1,750 Merit Marks + 600 Qualifying)",
    papers: [
      { name: "Paper A & B: Indian Language & English", marks: "300 + 300 (Qualifying)", focus: "Minimum qualifying standard; not added to merit rank" },
      { name: "Paper I: Essay", marks: "250 Marks", focus: "Philosophical, governance, socio-economic & national vision essays" },
      { name: "GS Paper I", marks: "250 Marks", focus: "Heritage & Culture, Modern/World History, Indian Society, Physical & Economic Geography" },
      { name: "GS Paper II", marks: "250 Marks", focus: "Constitution, Polity, Governance, Social Justice, Federalism, International Relations" },
      { name: "GS Paper III", marks: "250 Marks", focus: "Indian Economy, Budgeting, Agriculture, S&T, Environment, Disaster Mgmt, Internal Security" },
      { name: "GS Paper IV", marks: "250 Marks", focus: "Ethics, Integrity, Aptitude, Public Service Values, Probity & Case Studies" },
      { name: "Optional Papers I & II", marks: "250 + 250 = 500 Marks", focus: "Candidate-chosen optional subject from UPSC official list" }
    ]
  },
  {
    stage: "Stage 3: Interview / Personality Test",
    type: "UPSC Board Assessment (275 Marks · Grand Total = 2,025)",
    papers: [
      { name: "Personality Test", marks: "275 Marks", focus: "Mental alertness, balance of judgment, integrity, administrative & leadership aptitude" }
    ]
  }
];

export const STATES_UTS = [
  { name: "Andhra Pradesh", type: "State", coastal: true, borders: [], note: "974 km coastline (Bay of Bengal)" },
  { name: "Arunachal Pradesh", type: "State", coastal: false, borders: ["China", "Bhutan", "Myanmar"], note: "Tri-junction strategic frontier (ITBP, Indian Army, SSB, Assam Rifles)" },
  { name: "Assam", type: "State", coastal: false, borders: ["Bangladesh", "Bhutan"], note: "Gateway to Northeast (BSF, SSB)" },
  { name: "Bihar", type: "State", coastal: false, borders: ["Nepal"], note: "Open Indo-Nepal border (SSB)" },
  { name: "Chhattisgarh", type: "State", coastal: false, borders: [], note: "Mineral-rich heartland & LWE development focus" },
  { name: "Goa", type: "State", coastal: true, borders: [], note: "Arabian Sea coastal state" },
  { name: "Gujarat", type: "State", coastal: true, borders: ["Pakistan"], note: "Longest coastline among Indian states + Rann/Sir Creek border (BSF, ICG)" },
  { name: "Haryana", type: "State", coastal: false, borders: [], note: "NCR agricultural & industrial hub" },
  { name: "Himachal Pradesh", type: "State", coastal: false, borders: ["China"], note: "High-altitude LAC sector (ITBP)" },
  { name: "Jharkhand", type: "State", coastal: false, borders: [], note: "Core mineral/industrial belt" },
  { name: "Karnataka", type: "State", coastal: true, borders: [], note: "ISRO HQ, Bengaluru R&D/Semicon hub + Arabian Sea coast" },
  { name: "Kerala", type: "State", coastal: true, borders: [], note: "Vizhinjam transshipment port & Arabian Sea coast" },
  { name: "Madhya Pradesh", type: "State", coastal: false, borders: [], note: "Central heartland" },
  { name: "Maharashtra", type: "State", coastal: true, borders: [], note: "Financial capital (Mumbai) + Konkan coast" },
  { name: "Manipur", type: "State", coastal: false, borders: ["Myanmar"], note: "Indo-Myanmar border (Assam Rifles)" },
  { name: "Meghalaya", type: "State", coastal: false, borders: ["Bangladesh"], note: "Bangladesh hill frontier (BSF)" },
  { name: "Mizoram", type: "State", coastal: false, borders: ["Bangladesh", "Myanmar"], note: "Dual international borders (BSF, Assam Rifles)" },
  { name: "Nagaland", type: "State", coastal: false, borders: ["Myanmar"], note: "Indo-Myanmar border (Assam Rifles)" },
  { name: "Odisha", type: "State", coastal: true, borders: [], note: "DRDO ITR Chandipur & Bay of Bengal coast" },
  { name: "Punjab", type: "State", coastal: false, borders: ["Pakistan"], note: "Attari-Wagah & riverine border (BSF)" },
  { name: "Rajasthan", type: "State", coastal: false, borders: ["Pakistan"], note: "Thar desert international border (BSF)" },
  { name: "Sikkim", type: "State", coastal: false, borders: ["China", "Nepal", "Bhutan"], note: "Strategic tri-border Himalayan state (ITBP, SSB)" },
  { name: "Tamil Nadu", type: "State", coastal: true, borders: [], note: "Coromandel coast, VOC Port green hydrogen pilot" },
  { name: "Telangana", type: "State", coastal: false, borders: [], note: "Newest state (2014), IT & Pharma hub" },
  { name: "Tripura", type: "State", coastal: false, borders: ["Bangladesh"], note: "Surrounded on three sides by Bangladesh (BSF)" },
  { name: "Uttar Pradesh", type: "State", coastal: false, borders: ["Nepal"], note: "Most populous state + Nepal border (SSB)" },
  { name: "Uttarakhand", type: "State", coastal: false, borders: ["China", "Nepal"], note: "Strategic Himalayan passes (ITBP, SSB)" },
  { name: "West Bengal", type: "State", coastal: true, borders: ["Bangladesh", "Nepal", "Bhutan"], note: "Siliguri Corridor ('Chicken's Neck') + Sundarbans coast" },
  { name: "Andaman & Nicobar Islands", type: "UT", coastal: true, borders: [], note: "Longest UT coastline; Tri-Service Command in Bay of Bengal" },
  { name: "Chandigarh", type: "UT", coastal: false, borders: [], note: "Joint capital of Punjab & Haryana" },
  { name: "Dadra & Nagar Haveli and Daman & Diu", type: "UT", coastal: true, borders: [], note: "Merged UT (2020) on western coast" },
  { name: "Delhi (NCT)", type: "UT", coastal: false, borders: [], note: "National Capital Territory (Art. 239AA)" },
  { name: "Jammu & Kashmir", type: "UT", coastal: false, borders: ["Pakistan"], note: "Reorganised UT (2019); LoC + IB (Indian Army, BSF)" },
  { name: "Ladakh", type: "UT", coastal: false, borders: ["China", "Pakistan", "Afghanistan"], note: "Reorganised UT (2019); LAC + PoK/Wakhan claim (ITBP, Army)" },
  { name: "Lakshadweep", type: "UT", coastal: true, borders: [], note: "Coral archipelago in Arabian Sea" },
  { name: "Puducherry", type: "UT", coastal: true, borders: [], note: "Coastal UT with enclaves in TN, AP, Kerala" }
];

export const BORDERS = [
  { country: "Bangladesh", length: "4,096.7 km", states: "West Bengal, Assam, Meghalaya, Tripura, Mizoram (5)", force: "BSF (MHA)", doctrine: "Fencing, floodlighting, riverine patrol & BADP" },
  { country: "China (LAC)", length: "3,488.0 km", states: "Ladakh (UT), Himachal Pradesh, Uttarakhand, Sikkim, Arunachal Pradesh (5)", force: "ITBP (MHA) & Indian Army (MoD)", doctrine: "Vibrant Villages Programme (VVP) & BRO strategic roads" },
  { country: "Pakistan", length: "3,323.0 km", states: "Gujarat, Rajasthan, Punjab, J&K (UT), Ladakh (UT) (5)", force: "BSF (IB) & Indian Army (LoC)", doctrine: "Anti-drone tech, smart fencing, thermal surveillance" },
  { country: "Nepal", length: "1,751.0 km", states: "Uttarakhand, Uttar Pradesh, Bihar, West Bengal, Sikkim (5)", force: "SSB (MHA)", doctrine: "Open visa-free border with Joint Check Posts" },
  { country: "Myanmar", length: "1,643.0 km", states: "Arunachal Pradesh, Nagaland, Manipur, Mizoram (4)", force: "Assam Rifles (MHA admin / Army ops)", doctrine: "Border fencing & counter-insurgency coordination" },
  { country: "Bhutan", length: "699.0 km", states: "Sikkim, West Bengal, Assam, Arunachal Pradesh (4)", force: "SSB (MHA)", doctrine: "Friendly open border with SSB outposts" },
  { country: "Afghanistan (via PoK)", length: "106.0 km", states: "Ladakh (UT) — Gilgit-Baltistan (official claim)", force: "Strategic monitoring", doctrine: "Total India land border = 15,106.7 km" },
  { country: "Maritime Coastline", length: "7,516.6 km", states: "9 Coastal States + 4 Coastal/Island UTs", force: "Indian Coast Guard & Indian Navy (MoD) + Marine Police", doctrine: "Coastal radar chains & Sagarmala/port security" }
];

export const MHA_STRUCTURE = {
  departments: [
    { name: "Department of Internal Security", role: "IPS, CAPFs, law & order, insurgency, terrorism, LWE, visas & immigration" },
    { name: "Department of States", role: "Centre-State & Inter-State relations, UT administration, Freedom Fighters' pensions" },
    { name: "Department of Home", role: "Presidential/PM/Governor notifications, Parliament nominations, Census, births & deaths" },
    { name: "Department of Jammu, Kashmir & Ladakh Affairs", role: "Constitutional matters, J&K Reorganisation Act, development & security in J&K and Ladakh" },
    { name: "Department of Border Management", role: "International land & coastal borders, border infrastructure, BADP & VVP" },
    { name: "Department of Official Language", role: "Constitutional official language provisions & Official Languages Act, 1963" }
  ],
  capfs: [
    { name: "BSF (Border Security Force)", mandate: "Pakistan & Bangladesh borders + BSF Air Wing & Water Wing" },
    { name: "CRPF (Central Reserve Police Force)", mandate: "Internal security, LWE, law & order (CoBRA & RAF)" },
    { name: "CISF (Central Industrial Security Force)", mandate: "Airports, metros, nuclear/space facilities & PSUs" },
    { name: "ITBP (Indo-Tibetan Border Police)", mandate: "High-altitude LAC border with China" },
    { name: "SSB (Sashastra Seema Bal)", mandate: "Indo-Nepal and Indo-Bhutan borders" },
    { name: "Assam Rifles (AR)", mandate: "Indo-Myanmar border & NE counter-insurgency (MHA admin / Army ops)" },
    { name: "NSG (National Security Guard)", mandate: "Federal counter-terrorism & anti-hijack force (SAG & SRG)" }
  ],
  divisions: [
    "Administration", "Border Management-I & II", "Centre-State", "Coordination",
    "Counter Terrorism & Counter Radicalization (CTCR)", "Cyber & Information Security (C&IS) / I4C",
    "Disaster Management", "Finance", "Foreigners-I & II", "Freedom Fighters & Rehabilitation",
    "Internal Security-I & II", "International Cooperation", "J&K & Ladakh Affairs",
    "Judicial", "Left Wing Extremism (LWE)", "North East (NE)",
    "Police-I, Police-II & Police Modernisation", "Union Territories (UT)", "Women Safety"
  ]
};

export const UNION_MINISTRIES_CLUSTERS = [
  {
    cluster: "Strategic, Security & External Affairs",
    ministries: [
      "Ministry of Home Affairs (MHA)",
      "Ministry of Defence (MoD)",
      "Ministry of External Affairs (MEA)",
      "Ministry of Law and Justice",
      "Ministry of Personnel, Public Grievances and Pensions",
      "Ministry of Parliamentary Affairs"
    ]
  },
  {
    cluster: "Economy, Finance, Trade & Industry",
    ministries: [
      "Ministry of Finance (DEA, Expenditure, Revenue, Financial Services, DIPAM, Public Enterprises)",
      "Ministry of Commerce and Industry (DPIIT)",
      "Ministry of Corporate Affairs",
      "Ministry of Micro, Small and Medium Enterprises (MSME)",
      "Ministry of Heavy Industries",
      "Ministry of Textiles",
      "Ministry of Consumer Affairs, Food and Public Distribution",
      "Ministry of Cooperation"
    ]
  },
  {
    cluster: "Infrastructure, Transport, Energy & Environment",
    ministries: [
      "Ministry of Road Transport and Highways",
      "Ministry of Railways",
      "Ministry of Civil Aviation",
      "Ministry of Ports, Shipping and Waterways",
      "Ministry of Power",
      "Ministry of New and Renewable Energy (MNRE)",
      "Ministry of Petroleum and Natural Gas",
      "Ministry of Coal & Ministry of Mines",
      "Ministry of Environment, Forest and Climate Change (MoEFCC)",
      "Ministry of Jal Shakti",
      "Ministry of Housing and Urban Affairs"
    ]
  },
  {
    cluster: "Science, Digital Tech, Telecom & Space",
    ministries: [
      "Ministry of Electronics and Information Technology (MeitY)",
      "Ministry of Science and Technology (DST, DBT, DSIR)",
      "Ministry of Earth Sciences (MoES)",
      "Ministry of Communications",
      "Ministry of Information and Broadcasting",
      "Independent Dept: Department of Space (ISRO) & Department of Atomic Energy (DAE)"
    ]
  },
  {
    cluster: "Agriculture, Rural, Social Justice & Human Capital",
    ministries: [
      "Ministry of Agriculture and Farmers' Welfare",
      "Ministry of Rural Development & Ministry of Panchayati Raj",
      "Ministry of Education",
      "Ministry of Health and Family Welfare & Ministry of Ayush",
      "Ministry of Skill Development and Entrepreneurship",
      "Ministry of Labour and Employment",
      "Ministry of Women and Child Development",
      "Ministry of Social Justice and Empowerment & Ministry of Tribal Affairs",
      "Ministry of Minority Affairs & Ministry of Development of North Eastern Region (DoNER)",
      "Ministry of Fisheries, Animal Husbandry and Dairying & Ministry of Food Processing Industries",
      "Ministry of Culture, Ministry of Tourism & Ministry of Youth Affairs and Sports"
    ]
  }
];

export const GOV_PORTALS = [
  { name: "National Portal of India", url: "https://www.india.gov.in/", domain: "Central Gateway", upsc: "Single-window GoI portal for Union/State schemes & citizen services" },
  { name: "IGOD (Integrated Gov Online Directory)", url: "https://igod.gov.in/", domain: "Directories", upsc: "NIC catalog of all Indian ministries, departments & state sites" },
  { name: "Press Information Bureau (PIB)", url: "https://pib.gov.in/", domain: "Current Affairs", upsc: "Primary daily source for Cabinet approvals, schemes & GS II/III facts" },
  { name: "UPSC Official Portal", url: "https://upsc.gov.in/", domain: "Examination", upsc: "Notifications, CSE syllabus, previous year question papers & calendar" },
  { name: "Cabinet Secretariat", url: "https://cabsec.gov.in/", domain: "Governance", upsc: "Allocation of Business Rules 1961, Transaction of Business & GoI structure" },
  { name: "Ministry of Home Affairs (MHA)", url: "https://www.mha.gov.in/", domain: "Internal Security", upsc: "CAPFs, border lengths, disaster management, Centre-State & I4C data" },
  { name: "Ministry of External Affairs (MEA)", url: "https://www.mea.gov.in/", domain: "GS-II IR", upsc: "Bilateral briefs, Quad/IMEC/BRICS statements & foreign policy updates" },
  { name: "Ministry of Defence (MoD)", url: "https://www.mod.gov.in/", domain: "GS-III Defence", upsc: "Defence production, exports, HQ IDS & Atmanirbhar initiatives" },
  { name: "Union Budget & Economic Survey", url: "https://www.indiabudget.gov.in/", domain: "GS-III Economy", upsc: "Official Budget speech, Fiscal Deficit, Capex & Economic Survey PDFs" },
  { name: "NITI Aayog", url: "https://www.niti.gov.in/", domain: "Policy & Think Tank", upsc: "SDG India Index, Aspirational Districts/Blocks & Viksit Bharat reports" },
  { name: "IndiaAI Portal", url: "https://indiaai.gov.in/", domain: "S&T / AI", upsc: "IndiaAI Mission, Sovereign models, GPU compute & AI governance news" },
  { name: "ISRO Official Portal", url: "https://www.isro.gov.in/", domain: "GS-III Space", upsc: "Launch missions, IN-SPACe private space ecosystem & Gaganyaan updates" },
  { name: "MeitY", url: "https://www.meity.gov.in/", domain: "Digital & Semicon", upsc: "DPI (UPI/Aadhaar), Semicon 2.0, DPDP Act & cyber policy" },
  { name: "MNRE (Renewable Energy)", url: "https://mnre.gov.in/", domain: "GS-III Energy", upsc: "National Green Hydrogen Mission, GHCI portal & solar targets" },
  { name: "MoEFCC (Environment)", url: "https://moef.gov.in/", domain: "GS-III Environment", upsc: "EIA notifications, Wildlife/Forest conservation & COP climate stances" },
  { name: "Ministry of Education", url: "https://www.education.gov.in/", domain: "GS-II Social", upsc: "NEP 2020, NIRF, Bharatiya Bhasha Pustak & Atal Tinkering Labs" },
  { name: "Sansad (Parliament of India)", url: "https://sansad.in/", domain: "GS-II Polity", upsc: "Lok Sabha & Rajya Sabha bills, debates & Parliamentary Committees" },
  { name: "India Code (Legislations)", url: "https://www.indiacode.nic.in/", domain: "GS-II Law", upsc: "Full authoritative text of all Central & State Acts" },
  { name: "PRS Legislative Research", url: "https://prsindia.org/", domain: "Bill Summaries", upsc: "Crisp bill briefs, standing committee summaries & budget analyses" },
  { name: "Supreme Court of India", url: "https://www.sci.gov.in/", domain: "GS-II Judiciary", upsc: "Constitution Bench judgments & landmark constitutional rulings" },
  { name: "Election Commission of India", url: "https://www.eci.gov.in/", domain: "GS-II Elections", upsc: "Model Code of Conduct, electoral reforms & delimitation rules" },
  { name: "Reserve Bank of India (RBI)", url: "https://www.rbi.org.in/", domain: "GS-III Banking", upsc: "Monetary Policy Committee (MPC), GNPAs, forex reserves & UPI stats" },
  { name: "Open Government Data (data.gov.in)", url: "https://www.data.gov.in/", domain: "Datasets", upsc: "Verified macro/social datasets for Mains value-addition" },
  { name: "MyGov India", url: "https://www.mygov.in/", domain: "Citizen Governance", upsc: "Public consultations, scheme awareness & participatory democracy" }
];

export const LATEST_TRENDS = [
  {
    category: "AI & Sovereign Tech",
    gsPaper: "GS-III · S&T & Security",
    title: "IndiaAI Mission & India-AI Impact Summit (2025–2026)",
    points: [
      "India ranked 3rd globally in AI competitiveness and 2nd largest contributor to GitHub AI projects.",
      "Backed indigenous foundation/speech models (Sarvam AI, Gnani.AI, BharatGen) with subsidized GPU compute at central data centres like NIC Delhi.",
      "Hosted the India-AI Impact Summit (Feb 2026, New Delhi)—the first global AI summit in the Global South—and launched CATCH 2.0 (Cancer AI challenge)."
    ],
    source: "PIB / IndiaAI"
  },
  {
    category: "Defence AI Tie-Ups",
    gsPaper: "GS-III · Internal & External Security",
    title: "HQ IDS + Sarvam AI ('Chanakya') & Indian Army AI Roadmap",
    points: [
      "HQ Integrated Defence Staff signed a 5-year MoU (Oct 2026) with Sarvam AI (Chanakya division) for sovereign battlefield decision-support, multi-sensor fusion & geospatial intelligence.",
      "Parallel military AI pipelines include Drona 2.0 (Defence Cyber Agency audited) and indigenous LLM Jigasa, plus academic MoUs (e.g., NSUT).",
      "MHA's I4C deployed Samanvaya, Pratibimb & CyTrain modules alongside CAPF Modernization Plan-IV (UAVs, thermal imagers, automated border intrusion detection)."
    ],
    source: "PIB / MoD / MHA"
  },
  {
    category: "Semiconductors",
    gsPaper: "GS-III · Industrial Policy",
    title: "Semicon 2.0 Approved (₹1,27,500 Crore Outlay)",
    points: [
      "Building on Semicon 1.0 (10 projects worth ~₹1.60 lakh crore across 6 states), Cabinet approved Semicon 2.0 in July 2026 with ₹1,27,500 crore.",
      "Targets 6 pillars: chip design scaling, local equipment/materials, advanced fabs, ATMP/OSAT packaging, R&D, and skilling 1 lakh engineers/technicians.",
      "3nm chip design centres inaugurated in Noida & Bengaluru alongside ~₹1 lakh crore forward investment commitments."
    ],
    source: "PIB / MeitY"
  },
  {
    category: "Economy & Budget",
    gsPaper: "GS-III · Indian Economy",
    title: "Economic Survey 2025–26 & Union Budget Highlights",
    points: [
      "Real GDP estimated at 7.4% (FY26) and projected at 6.8%–7.2% (FY27); retail inflation averaged 1.7% (Apr–Dec 2025).",
      "Fiscal Deficit narrowed to 4.4% of GDP (FY26 BE from 4.8% in FY25); Revenue Deficit at 1.5%; Scheduled Commercial Bank GNPAs fell to 2.2%.",
      "Forex reserves >$701B; CAD moderated to 0.8% in H1 FY26; 100% tax rebate up to ₹12 lakh under new regime; PM Dhan-Dhaanya Krishi Yojana & BharatNet to schools/PHCs."
    ],
    source: "indiabudget.gov.in / PIB"
  },
  {
    category: "Space & Green Energy",
    gsPaper: "GS-III · Space & Environment",
    title: "ISRO Space Economy ($9B) & Green Hydrogen Certification (2026)",
    points: [
      "India's space startups grew to ~440 by mid-2026 ($9B valuation, >$618M private investment, 100+ IN-SPACe authorizations, ~400 foreign satellites launched).",
      "National Green Hydrogen Mission (5 MMT by 2030): awarded 3,000 MW/yr electrolyser manufacturing & >8.6 lakh MTPA green hydrogen capacity under SIGHT.",
      "MNRE launched the Green Hydrogen Certification Portal of India (GHCI) in 2026 alongside port pilots at VOC Port & Kandla."
    ],
    source: "PIB / ISRO / MNRE"
  },
  {
    category: "Defence Exports & IR",
    gsPaper: "GS-II & GS-III · Diplomacy & Exports",
    title: "Record ₹38,424 Cr Defence Exports & Global South Partnerships",
    points: [
      "FY 2025–26 defence exports surged 62.66% to ₹38,424 crore across 80–100 countries (45% private sector, 54% DPSUs); domestic production hit ₹1.78 lakh crore.",
      "2026–27 Defence Budget reached ₹7.85 lakh crore to sustain indigenous co-development.",
      "Foreign policy anchored in Global South leadership, Quad, IMEC connectivity corridor, and global cross-border UPI Digital Public Infrastructure (DPI) links."
    ],
    source: "PIB / MEA / MoD"
  }
];

export const QUIZ_QUESTIONS = [
  {
    q: "Under which constitutional provision are the Government of India (Allocation of Business) Rules, 1961 issued?",
    options: ["Article 74(1)", "Article 77(3)", "Article 75(3)", "Article 356"],
    answer: 1,
    explain: "Article 77(3) empowers the President to make rules for the more convenient transaction of Government business and allocation among Ministers."
  },
  {
    q: "Which Central Armed Police Force (CAPF) guards the 1,643 km India–Myanmar border under MHA administrative control and Indian Army operational control?",
    options: ["BSF", "ITBP", "Assam Rifles", "SSB"],
    answer: 2,
    explain: "Assam Rifles guards the Indo-Myanmar border and has dual control: administrative under MHA and operational under the Indian Army."
  },
  {
    q: "Which Indian state shares an international border with three countries: Bangladesh, Nepal, and Bhutan?",
    options: ["Assam", "Sikkim", "West Bengal", "Arunachal Pradesh"],
    answer: 2,
    explain: "West Bengal borders Bangladesh, Nepal, and Bhutan (while Sikkim borders China, Nepal, and Bhutan; Arunachal Pradesh borders China, Bhutan, and Myanmar)."
  },
  {
    q: "What is the official Fiscal Deficit target for FY26 (Budget Estimate) highlighted in the Economic Survey / Union Budget 2025–26?",
    options: ["5.1% of GDP", "4.8% of GDP", "4.4% of GDP", "3.9% of GDP"],
    answer: 2,
    explain: "The FY26 Fiscal Deficit target is 4.4% of GDP, consolidating downward from 4.8% in FY25."
  },
  {
    q: "What is the total outlay approved by the Union Cabinet for Semicon 2.0 (July 2026)?",
    options: ["₹76,000 crore", "₹1,27,500 crore", "₹50,000 crore", "₹1,60,000 crore"],
    answer: 1,
    explain: "Semicon 2.0 was approved in July 2026 with a ₹1,27,500 crore outlay covering chip design, fabs, ATMP/OSAT, equipment/materials, R&D, and skilling 1 lakh engineers."
  },
  {
    q: "Which pair of analytical modules operates under MHA's Indian Cyber Crime Coordination Centre (I4C)?",
    options: ["Samanvaya & Pratibimb", "Bhashini & ONDC", "Sparsh & SPRINT", "Samudrayaan & Matsya"],
    answer: 0,
    explain: "I4C deploys Samanvaya, Pratibimb (cybercrime mapping), and CyTrain for law-enforcement capacity building."
  }
];

export const JOB_PORTALS = [
  { name: "UPSC Official Exam Portal", url: "https://upsc.gov.in/", category: "Civil Services & Defence", desc: "Official notifications, CSE, CAPF (AC), CDS, NDA, IFoS, IES & CMS recruitment." },
  { name: "UPSC Online Application (OTR)", url: "https://upsconline.nic.in/", category: "Applications", desc: "One-Time Registration (OTR), online exam forms & admit card portal." },
  { name: "Staff Selection Commission (SSC)", url: "https://ssc.gov.in/", category: "Central Group B & C", desc: "SSC CGL, CHSL, JE, GD Constable & central ministry ASO/Inspector roles." },
  { name: "National Career Service (NCS)", url: "https://www.ncs.gov.in/", category: "National Portal", desc: "Ministry of Labour & Employment portal for verified public/private jobs & counselling." },
  { name: "Join Indian Army", url: "https://joinindianarmy.nic.in/", category: "Armed Forces", desc: "Indian Army Officer entries (NDA, CDS, TGC, SSC Tech) & Agniveer notifications." },
  { name: "Join Indian Navy", url: "https://www.joinindiannavy.gov.in/", category: "Armed Forces", desc: "Indian Naval Academy (INA), SSC Officer & Agnipath recruitment portal." },
  { name: "DRDO Recruitment & RAC", url: "https://www.drdo.gov.in/", category: "Defence R&D", desc: "Scientist 'B' & CEPTAM technical roles in India's premier defence R&D agency." },
  { name: "ISRO Careers", url: "https://www.isro.gov.in/Careers.html", category: "Space R&D", desc: "Scientist/Engineer (SC), Technical Assistant & space research openings." },
  { name: "RBI Opportunities", url: "https://opportunities.rbi.org.in/", category: "Regulatory & Finance", desc: "RBI Grade B Officer, Assistant & specialist economist/analytics recruitment." },
  { name: "IBPS Banking Portal", url: "https://ibps.in/", category: "Public Sector Banks", desc: "Probationary Officer (PO), Clerk & Specialist Officer exams for PSBs." },
  { name: "Apprenticeship India (NAPS)", url: "https://www.apprenticeshipindia.gov.in/", category: "Skill & Industry", desc: "Skill India apprenticeships across manufacturing, EV, semicon & digital sectors." }
];

export const JOB_ROLES = [
  {
    role: "IAS / IPS / IFS & Central Services (UPSC CSE)",
    track: "UPSC Civil Services",
    minAge: 21,
    maxAgeGen: 32,
    obcBonus: 3,
    scstBonus: 5,
    attempts: "Gen/EWS: 6 | OBC: 9 | SC/ST: Unlimited (within age)",
    edu: "any",
    eduLabel: "Bachelor's degree in any discipline (Indian citizen required for IAS/IPS/IFS)",
    duties: "District administration, public policy execution, law & order (IPS), diplomacy (IFS), revenue & audit (IRS/IA&AS)."
  },
  {
    role: "CAPF Assistant Commandant (UPSC CAPF AC)",
    track: "Defence & CAPF",
    minAge: 20,
    maxAgeGen: 25,
    obcBonus: 3,
    scstBonus: 5,
    attempts: "No attempt cap (within age limit)",
    edu: "any",
    eduLabel: "Bachelor's degree from a recognized university (Male & Female eligible)",
    duties: "Commanding border & internal security battalions in BSF, CRPF, CISF, ITBP & SSB under MHA."
  },
  {
    role: "Indian Army / Navy / Air Force Officer (UPSC CDS)",
    track: "Defence & CAPF",
    minAge: 19,
    maxAgeGen: 25,
    obcBonus: 0,
    scstBonus: 0,
    attempts: "No attempt cap (within age & marital criteria)",
    edu: "any",
    eduLabel: "IMA/OTA: Any Graduate | INA: Engg Degree | AFA: 10+2 Physics & Math + Grad / B.Tech",
    duties: "Commissioned military leadership across combat arms, naval fleet operations, and air defence."
  },
  {
    role: "Indian Forest Service Officer (UPSC IFoS)",
    track: "UPSC Civil Services",
    minAge: 21,
    maxAgeGen: 32,
    obcBonus: 3,
    scstBonus: 5,
    attempts: "Gen/EWS: 6 | OBC: 9 | SC/ST: Unlimited (within age)",
    edu: "science",
    eduLabel: "Bachelor's degree in Science, Engineering, Agriculture, Forestry, or Veterinary Science",
    duties: "Forest conservation, biodiversity management, climate resilience & wildlife governance."
  },
  {
    role: "Central Secretariat ASO / Income Tax / CBI (SSC CGL)",
    track: "SSC / Banking / Regulatory",
    minAge: 18,
    maxAgeGen: 30,
    obcBonus: 3,
    scstBonus: 5,
    attempts: "No attempt cap (within post-specific age limit, up to 32 for select posts)",
    edu: "any",
    eduLabel: "Bachelor's degree in any discipline from a recognized university",
    duties: "Policy drafting in Union Ministries (CSS), tax administration, audit & federal investigation."
  },
  {
    role: "RBI Grade B Officer (Central Banking)",
    track: "SSC / Banking / Regulatory",
    minAge: 21,
    maxAgeGen: 30,
    obcBonus: 3,
    scstBonus: 5,
    attempts: "Gen: 6 attempts | Relaxed for OBC/SC/ST as per RBI rules",
    edu: "any",
    eduLabel: "Bachelor's degree (60% Gen / 50% SC-ST-PwBD) or Master's degree",
    duties: "Monetary policy research, banking supervision, forex management & digital payments (UPI) regulation."
  },
  {
    role: "ISRO / DRDO Scientist-Engineer",
    track: "Space, R&D & Tech",
    minAge: 21,
    maxAgeGen: 28,
    obcBonus: 3,
    scstBonus: 5,
    attempts: "No fixed attempt cap (within recruitment age limit)",
    edu: "eng",
    eduLabel: "B.E. / B.Tech in Electronics, Mechanical, Computer Science, or Aerospace (approx. 65%+ / GATE)",
    duties: "Indigenous launch vehicles, defence AI systems, radar, avionics & sovereign chip/quantum research."
  },
  {
    role: "Public Sector Bank Officer (IBPS PO)",
    track: "SSC / Banking / Regulatory",
    minAge: 20,
    maxAgeGen: 30,
    obcBonus: 3,
    scstBonus: 5,
    attempts: "No attempt cap (within age limit)",
    edu: "any",
    eduLabel: "Graduation in any discipline from a recognized university",
    duties: "Credit delivery for MSMEs & agriculture, financial inclusion & priority-sector lending."
  }
];

export const FUTURE_GROWTH_PILLARS = [
  {
    sector: "Macro Economy & Manufacturing",
    target: "$7.5T Economy by 2030 -> Viksit Bharat 2047",
    points: [
      "Doubling manufacturing value-added via PLI schemes, Make in India & PM Gati-Shakti multimodal logistics.",
      "Scaling formal employment & women's workforce participation toward 400M+ women in the workforce."
    ]
  },
  {
    sector: "Sovereign AI & Semicon 2.0",
    target: "₹1,27,500 Cr Semicon 2.0 + IndiaAI Compute",
    points: [
      "Building 3nm design hubs (Noida/Bengaluru), ATMP/OSAT fabs, local chip materials & skilling 1 lakh chip engineers.",
      "Scaling indigenous multilingual models (Sarvam AI, BharatGen) & global DPI partnerships (UPI/ONDC)."
    ]
  },
  {
    sector: "Defence & Space Self-Reliance",
    target: "₹8.8T ($100B+) Defence Economy by 2047",
    points: [
      "Scaling defence exports from ₹38,424 cr (FY26) to ₹50,000 cr (2029) and $33B–$44B by 2047 across 80+ countries.",
      "Expanding ISRO's $9B space economy (~440 startups) via IN-SPACe commercialization & deep-space missions."
    ]
  },
  {
    sector: "Green Hydrogen & Clean Tech",
    target: "5 MMT/yr Green H2 (2030) -> Net Zero 2070",
    points: [
      "Decarbonizing steel, fertilizers, refineries & ports (VOC Port, Kandla) via GHCI certification & 3,000 MW/yr electrolysers.",
      "Generating millions of clean-tech jobs across solar, battery storage, EVs & circular economy supply chains."
    ]
  }
];

export const CONTRIBUTION_TRACKS = [
  {
    id: "civil",
    label: "Civil Servants & Governance",
    headline: "Delivering Citizen-Centric Last-Mile Outcomes",
    actions: [
      "Lead Aspirational Districts/Blocks, Vibrant Villages border development & PM Dhan-Dhaanya Krishi convergence.",
      "Modernize policing & cyber safety using MHA's I4C tools (Samanvaya, Pratibimb, CyTrain) and Digital Public Infrastructure.",
      "Drive transparent capex execution, cooperative federalism, and outcome-based fiscal governance."
    ]
  },
  {
    id: "tech",
    label: "AI, Semicon & Space Researchers",
    headline: "Building Sovereign Compute, Chips & Deep Tech",
    actions: [
      "Contribute to sovereign foundation models (BharatGen, Sarvam AI) & healthcare challenges like CATCH 2.0.",
      "Design indigenous 3nm chips, RISC-V/silicon IP, and defence AI pipelines (Drona 2.0, Jigasa, Chanakya).",
      "Launch payloads, Earth observation analytics, and downstream space applications via ISRO & IN-SPACe."
    ]
  },
  {
    id: "startup",
    label: "Entrepreneurs & MSMEs",
    headline: "Scaling Global Supply Chains & Clean Manufacturing",
    actions: [
      "Build private defence & aerospace subsystems—private firms already drive ~45% of India's ₹38,424 cr defence exports.",
      "Participate in SIGHT green hydrogen incentives, Bharat Cleantech Manufacturing, and PLI value chains.",
      "Leverage UPI, ONDC, and BharatNet rural broadband to formalize Tier-2/Tier-3 commerce."
    ]
  },
  {
    id: "youth",
    label: "Students & Skilled Workforce",
    headline: "Powering India's Demographic Dividend",
    actions: [
      "Upskill via NAPS Apprenticeships, Skill India, and NEP 2020 multidisciplinary tracks in AI, EV & semiconductor fabs.",
      "Join public service via UPSC CSE, CAPF AC, CDS, SSC, RBI, or ISRO/DRDO scientific cadres.",
      "Advance regional-language knowledge inclusion (Bharatiya Bhasha Pustak) and grassroots civic innovation on MyGov."
    ]
  }
];

