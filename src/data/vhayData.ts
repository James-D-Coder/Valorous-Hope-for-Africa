export const SITE_META = {
  name: "Valorous Hope for African Youths",
  shortName: "VHAY",
  founder: "Akuma Shedrack Chukwuebuka",
  founded: "July 2022",
  nature: "Pan-African Non-Profit Organisation",
  tagline: "Building Hope. Inspiring Generations. Preserving Legacies.",
  motto: "Restoring Hope, Raising Leaders, Rebuilding Africa.",
  brandTagline: "One Africa, Reborn • Empowering Her Youths",
  vision:
    "To raise a new generation of visionary, value-driven, and purpose-centered African Youths who will transform education, governance, and innovation, building a prosperous, peaceful, and self-reliant Africa.",
  mission:
    "To empower, educate and engage African youths through leadership development, entrepreneurship, education, healthcare, and environmental sustainability – providing platforms that connect young people to opportunities, amplify their voices and position them as key drivers of Africa’s transformation.",
};

export const PHILOSOPHY_PAIRS = [
  { left: "Education", right: "Opportunity" },
  { left: "Skills Acquisition", right: "Productive Equipment" },
  { left: "Entrepreneurship", right: "Economic Independence" },
  { left: "Healthcare", right: "Human Development" },
  { left: "Agriculture", right: "Food Security" },
  { left: "Environmental Responsibility", right: "Sustainable Communities" },
  { left: "Leadership Development", right: "Responsible Governance" },
];

export interface StatItem {
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

export const STATS_SETS: Record<
  "verified" | "web",
  { title: string; note: string; items: StatItem[] }
> = {
  verified: {
    title: "Feb 2026 Verified Profile",
    note: "Figures documented in the independent February 2026 OHAFIATV profile: over 500 people empowered, representation across 28 Nigerian states and 12 African countries, and physical engagement across all 13 Ebonyi LGAs (70+ communities).",
    items: [
      { target: 500, suffix: "+", label: "People Empowered", detail: "Reported earlier impact baseline" },
      { target: 28, suffix: "", label: "Nigerian States", detail: "National representation" },
      { target: 12, suffix: "", label: "African Countries", detail: "Continental reach (Feb 2026)" },
      { target: 13, suffix: "", label: "Ebonyi LGAs", detail: "Full state needs-assessment coverage" },
      { target: 70, suffix: "+", label: "Communities", detail: "Visited in Oct 2025 assessment" },
      { target: 2022, suffix: "", label: "Year Founded", detail: "Established July 2022" },
    ],
  },
  web: {
    title: "Indexed Site Figures",
    note: "Headline figures currently displayed on VHAY’s indexed website (1,000+ youths empowered, 14+ countries, 20+ skills programmes, 50+ community partners). Displayed transparently while beneficiary registers undergo full audit reconciliation.",
    items: [
      { target: 1000, suffix: "+", label: "Youths Empowered", detail: "Indexed website headline" },
      { target: 14, suffix: "+", label: "Countries Reached", detail: "Expanded continental reach" },
      { target: 20, suffix: "+", label: "Skills Programmes", detail: "Vocational & digital cohorts" },
      { target: 50, suffix: "+", label: "Community Partners", detail: "Local & institutional collaborators" },
      { target: 13, suffix: "", label: "Ebonyi LGAs", detail: "Needs assessment coverage" },
      { target: 2022, suffix: "", label: "Year Founded", detail: "Established July 2022" },
    ],
  },
};

export interface AgendaPillar {
  num: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  interventions: string[];
  solves: string;
  benefits: string;
}

export const AGENDA_PILLARS: AgendaPillar[] = [
  {
    num: "01",
    slug: "youth-empowerment",
    title: "Youth Empowerment and Skills Acquisition",
    shortTitle: "Youth Empowerment & Skills",
    summary:
      "Equipping young people with practical vocational and digital skills plus productive startup equipment to become self-reliant.",
    image: "/media/programmes/skills-laptop-handover.jpg",
    imageAlt: "VHAY founder handing an HP Notebook laptop to a youth empowerment beneficiary",
    imagePosition: "50% 25%",
    interventions: [
      "Free vocational and digital skills training",
      "Tailoring, fashion design, baking, shoemaking, and beauty trades",
      "Computer and digital skills development",
      "Distribution of production equipment to selected beneficiaries",
      "Mentorship and guidance for young entrepreneurs",
    ],
    solves: "Unemployment, lack of practical skills, and limited access to startup resources.",
    benefits: "Increased employability, self-employment, income generation, confidence, and financial independence.",
  },
  {
    num: "02",
    slug: "education-scholarships",
    title: "Education and Scholarship Support",
    shortTitle: "Education & Scholarships",
    summary:
      "Removing financial barriers through scholarships, learning materials, and retention advocacy for disadvantaged students.",
    image: "/media/programmes/edu-school-group.jpg",
    imageAlt: "VHAY field team with school children during an educational outreach",
    imagePosition: "50% 68%",
    interventions: [
      "Scholarships and educational assistance for disadvantaged students",
      "Educational materials, uniforms, and learning resources",
      "Support for children from financially challenged households",
      "Awareness and advocacy for access to quality education",
      "Support for children at risk of dropping out of school",
    ],
    solves: "Financial barriers, unequal educational opportunities, and the risk of school abandonment.",
    benefits: "Improved school attendance, better learning opportunities, and reduced educational exclusion.",
  },
  {
    num: "03",
    slug: "healthcare-medical",
    title: "Healthcare and Medical Support",
    shortTitle: "Healthcare & Medical Support",
    summary:
      "Delivering free community medical outreaches, basic health screenings, and preventive healthcare education.",
    image: "/media/programmes/med-outreach-field.jpg",
    imageAlt: "Volunteer healthcare professionals conducting free community consultations",
    imagePosition: "50% 58%",
    interventions: [
      "Free community medical outreaches (including Ifite Ogwari, Anambra)",
      "Basic health screening and medical consultations",
      "Health education and preventive healthcare awareness",
      "Support for vulnerable individuals requiring medical attention",
      "Community health advocacy and partnerships with clinicians",
    ],
    solves: "Barriers to basic healthcare, inadequate health awareness, and medical affordability gaps.",
    benefits: "Improved health awareness, early identification of health concerns, and healthier communities.",
  },
  {
    num: "04",
    slug: "agricultural-development",
    title: "Agricultural Development",
    shortTitle: "Agricultural Development",
    summary:
      "Promoting modern agriculture as an engine for youth employment, food security, and rural community resilience.",
    image: "/media/programmes/agric-livestock-1.jpg",
    imageAlt: "VHAY representative engaging young livestock farmers in the field",
    imagePosition: "50% 75%",
    interventions: [
      "Agricultural sensitisation and practical awareness",
      "Youth participation in crop production and livestock opportunities",
      "Training on sustainable farming practices",
      "Smart agriculture and technology-based agricultural awareness",
      "Advocacy for agricultural entrepreneurship and food security",
    ],
    solves: "Low youth participation in agriculture, limited agricultural knowledge, and food insecurity.",
    benefits: "Improved agricultural participation, increased food production potential, and rural economic opportunities.",
  },
  {
    num: "05",
    slug: "environmental-sustainability",
    title: "Environmental Sustainability",
    shortTitle: "Environmental Sustainability",
    summary:
      "Promoting environmental protection, community sanitation, and responsible waste management for future generations.",
    image: "/media/programmes/ebonyi-elders-dialogue.jpg",
    imageAlt: "VHAY team discussing community sanitation and environmental needs with local leaders",
    imagePosition: "50% 62%",
    interventions: [
      "Environmental education and awareness",
      "Community sanitation and waste management advocacy",
      "Promotion of responsible waste disposal",
      "Climate change awareness and environmental protection",
      "Youth participation in community environmental initiatives",
    ],
    solves: "Environmental degradation, poor waste management, and inadequate sanitation awareness.",
    benefits: "Cleaner communities, improved environmental awareness, and healthier surroundings.",
  },
  {
    num: "06",
    slug: "entrepreneurship-economic",
    title: "Entrepreneurship and Economic Development",
    shortTitle: "Entrepreneurship & Economy",
    summary:
      "Helping young people move from dependency to job creation through business literacy, mentorship, and startup equipment.",
    image: "/media/programmes/entre-certificates.jpg",
    imageAlt: "VHAY graduating entrepreneurs proudly holding their training certificates",
    imagePosition: "50% 48%",
    interventions: [
      "Entrepreneurship and business development training",
      "Business management and financial literacy awareness",
      "Startup equipment and productive resources for selected beneficiaries",
      "Small business mentorship",
      "Encouragement of innovation and local enterprise development",
    ],
    solves: "Limited access to business knowledge, startup capital, and sustainable income opportunities.",
    benefits: "Business creation, improved financial literacy, household income growth, and local economic expansion.",
  },
  {
    num: "07",
    slug: "leadership-transformation",
    title: "Leadership Development and Community Transformation",
    shortTitle: "Leadership & Governance",
    summary:
      "Raising visionary, accountable young leaders committed to civic duty, peacebuilding, social inclusion, and rehabilitation.",
    image: "/media/programmes/founder-speaking.jpg",
    imageAlt: "VHAY founder speaking on youth leadership and civic transformation",
    imagePosition: "50% 24%",
    interventions: [
      "Leadership development and mentorship",
      "Civic education and community participation",
      "Youth engagement in governance and development",
      "Peacebuilding, community dialogue, and social inclusion",
      "Social justice, rehabilitation, transparency, and accountability",
    ],
    solves: "Inadequate youth representation, limited leadership opportunities, and weak civic participation.",
    benefits: "Responsible leadership, stronger community participation, peaceful coexistence, and accountable governance.",
  },
];

export const FIVE_AIMS = [
  { num: "01", text: "To reduce poverty through skill-based empowerment." },
  { num: "02", text: "To provide free medical services to indigent and vulnerable citizens." },
  {
    num: "03",
    text: "To collect accurate and verifiable data to drive future policy and humanitarian interventions.",
  },
  { num: "04", text: "To promote social inclusion, peacebuilding, and sustainable economic development." },
  {
    num: "05",
    text: "To boost Nigeria’s GDP by equipping citizens to become job creators and tax contributors, starting from Ebonyi State.",
  },
];

export const EBONYI_CHALLENGES = [
  {
    id: "water",
    label: "Clean Water",
    title: "Inadequate Access to Clean Water",
    finding:
      "Multiple communities across Ebonyi State face serious difficulty accessing reliable and safe water, affecting domestic life, hygiene, sanitation, and public health.",
    response:
      "Mobilise community-based clean water partnerships, borehole advocacy, and rural sanitation education.",
    image: "/media/programmes/ebonyi-elders-dialogue.jpg",
    imagePosition: "50% 62%",
  },
  {
    id: "education",
    label: "School Infrastructure",
    title: "Poor Educational Infrastructure",
    finding:
      "Several rural schools visited lack adequate learning facilities, perimeter fencing, functional sanitation facilities, and conducive learning environments.",
    response:
      "Pair direct student scholarships and learning material drops with advocacy for safer school infrastructure.",
    image: "/media/programmes/edu-supplies-drop.jpg",
    imagePosition: "50% 52%",
  },
  {
    id: "healthcare",
    label: "Rural Healthcare",
    title: "Limited Healthcare Services",
    finding:
      "Rural communities experience steep geographical and financial barriers when seeking essential medical consultations and preventive screening.",
    response:
      "Deploy volunteer medical professionals for free community medical outreaches and preventive health awareness.",
    image: "/media/programmes/med-screening-table.jpg",
    imagePosition: "50% 58%",
  },
  {
    id: "infrastructure",
    label: "Electricity & Services",
    title: "Deficiencies in Basic Infrastructure",
    finding:
      "Community interactions highlighted prolonged gaps in basic services — notably in Akaeze (Ivo LGA), where electricity infrastructure remained without a functioning power supply for over a decade.",
    response:
      "Document verified infrastructure gaps to attract institutional partners and advocate for resilient basic services.",
    image: "/media/programmes/ebonyi-inclusion-hut.jpg",
    imagePosition: "50% 56%",
  },
  {
    id: "economic",
    label: "Youth Economic Access",
    title: "Limited Economic Opportunities",
    finding:
      "Young people across the 70+ engaged communities urgently need practical vocational/digital skills, agricultural pathways, and productive startup tools.",
    response:
      "Scale VHAY’s Skills + Productive Equipment model, agri-entrepreneurship, and SME mentorship cohorts.",
    image: "/media/programmes/ebonyi-market-tailor.jpg",
    imagePosition: "50% 58%",
  },
];

export const CORE_VALUES = [
  { name: "Integrity", desc: "Honesty, transparency, and responsible conduct in every intervention." },
  { name: "Accountability", desc: "Responsible stewardship of donations, equipment, and commitments." },
  { name: "Empowerment", desc: "Providing practical knowledge and tools for lifelong self-improvement." },
  { name: "Service", desc: "Serving individuals and underserved communities with compassion." },
  { name: "Equality of Opportunity", desc: "Supporting access to opportunity regardless of economic background." },
  { name: "Innovation", desc: "Encouraging fresh ideas and practical solutions to development challenges." },
  { name: "Sustainability", desc: "Prioritising interventions engineered to produce lasting community benefits." },
  { name: "Unity", desc: "Believing Africa’s transformation requires collective responsibility." },
];

export const CHALLENGE_RESPONSE_TABLE = [
  { challenge: "Youth unemployment", response: "Skills acquisition and entrepreneurship" },
  { challenge: "Lack of startup capital and equipment", response: "Productive equipment and business support" },
  { challenge: "Educational exclusion", response: "Scholarships and educational assistance" },
  { challenge: "Limited healthcare access", response: "Free medical outreaches and awareness" },
  { challenge: "Food insecurity", response: "Agricultural development and sensitisation" },
  { challenge: "Environmental degradation", response: "Environmental education and sanitation advocacy" },
  { challenge: "Weak youth leadership participation", response: "Leadership development and civic engagement" },
  { challenge: "Limited community development", response: "Needs assessments and community-driven interventions" },
];

export const DEVELOPMENT_STEPS = [
  { step: "01", title: "Identify the Challenge", desc: "Engage communities, listen to residents, and document actual needs." },
  { step: "02", title: "Develop Practical Interventions", desc: "Design programmes around verified challenges and available resources." },
  { step: "03", title: "Empower Beneficiaries", desc: "Deliver training, education, productive equipment, and mentorship." },
  { step: "04", title: "Measure the Results", desc: "Document beneficiaries, activities, outcomes, and lessons learned." },
  { step: "05", title: "Promote Sustainability", desc: "Support beneficiaries to sustain progress and uplift others." },
];

export const EQUIPMENT_LIST = [
  "Laptops for digital skills",
  "Sewing machines for tailoring and fashion design",
  "Shoemaking and leather production tools",
  "Baking and pastry equipment (mixers & ovens)",
  "Hairdressing and beauty salon kits",
  "Other vocational production tools",
];

export const TARGET_BENEFICIARIES = [
  "Unemployed and underemployed young people",
  "Students from financially disadvantaged households",
  "Children at risk of losing access to education",
  "Young people interested in vocational and digital skills",
  "Emerging entrepreneurs and small business owners",
  "Rural farmers and agricultural communities",
  "Women and vulnerable households",
  "Underserved communities with limited access to basic services",
  "Community leaders and youths interested in leadership development",
];

export const BENEFITS_MATRIX = [
  { group: "Young people", benefit: "Practical skills, employability, entrepreneurship, and confidence" },
  { group: "Students", benefit: "Educational support and improved access to learning" },
  { group: "Entrepreneurs", benefit: "Business knowledge, startup equipment, and income opportunities" },
  { group: "Families", benefit: "Improved economic opportunities and household resilience" },
  { group: "Rural communities", benefit: "Healthcare awareness, agricultural opportunities, and advocacy" },
  { group: "Women", benefit: "Skills, entrepreneurship, and increased economic participation" },
  { group: "Farmers", benefit: "Agricultural knowledge and food security opportunities" },
  { group: "African society", benefit: "Responsible leadership, innovation, and sustainable development" },
];

export const PARTNER_CATEGORIES = [
  "International development organisations",
  "Government agencies and public institutions",
  "Corporate organisations and private-sector businesses",
  "Educational institutions and scholarship foundations",
  "Hospitals and healthcare professionals",
  "Agricultural organisations and development agencies",
  "Environmental organisations",
  "Philanthropists and charitable foundations",
  "Volunteers, mentors, and professionals",
];

export const GALLERY_ITEMS = [
  { src: "/media/programmes/skills-tech-training.jpg", pos: "50% 45%", category: "Vocational & Tools", title: "Digital & Tech Skills Classroom", caption: "Facilitator guiding young trainees during VHAY professional tech skills training." },
  { src: "/media/programmes/skills-laptop-handover.jpg", pos: "50% 25%", category: "Vocational & Tools", title: "HP Laptop Handover to Graduate", caption: "Bridging digital skills training with productive startup hardware." },
  { src: "/media/programmes/skills-baking-mixer.jpg", pos: "50% 30%", category: "Vocational & Tools", title: "Baking & Culinary Equipment Support", caption: "Handing over mixers and gas burners for instant enterprise launch." },
  { src: "/media/programmes/skills-beauty-kit.jpg", pos: "50% 25%", category: "Vocational & Tools", title: "Beauty & Hairdressing Starter Kit", caption: "Equipping beauty trainees with mannequins and salon tools." },
  { src: "/media/programmes/skills-hair-training.jpg", pos: "50% 35%", category: "Vocational & Tools", title: "Hands-On Cosmetology Workshop", caption: "Practical peer-to-peer skill mastery during training." },
  { src: "/media/programmes/edu-school-group.jpg", pos: "50% 68%", category: "Education", title: "Rural School Community Engagement", caption: "VHAY team alongside students and teachers during educational outreach." },
  { src: "/media/programmes/edu-supplies-drop.jpg", pos: "50% 52%", category: "Education", title: "Distribution of Learning Materials", caption: "Providing cartons of educational supplies to underserved pupils." },
  { src: "/media/programmes/edu-uniform-support.jpg", pos: "50% 32%", category: "Education", title: "Student Uniform & Book Support", caption: "Ensuring financial barriers never push capable children out of school." },
  { src: "/media/programmes/med-outreach-field.jpg", pos: "50% 58%", category: "Healthcare", title: "Free Community Medical Outreach", caption: "Volunteer clinicians providing screening, consultations, and medication." },
  { src: "/media/programmes/med-inclusion-group.jpg", pos: "50% 48%", category: "Healthcare", title: "Inclusive Health & Mobility Support", caption: "Engaging persons with disabilities and community residents." },
  { src: "/media/programmes/agric-livestock-1.jpg", pos: "50% 75%", category: "Agriculture", title: "Pastoral & Livestock Field Outreach", caption: "Engaging young agricultural producers on modern livestock practices." },
  { src: "/media/programmes/agric-livestock-2.jpg", pos: "50% 75%", category: "Agriculture", title: "Rural Agribusiness Sensitisation", caption: "Connecting grassroots agriculturalists with enterprise thinking." },
  { src: "/media/programmes/ebonyi-elders-dialogue.jpg", pos: "50% 62%", category: "Needs Assessment", title: "Ebonyi Community Stakeholder Dialogue", caption: "Listening directly to local elders during the 13-LGA assessment." },
  { src: "/media/programmes/ebonyi-market-tailor.jpg", pos: "50% 58%", category: "Needs Assessment", title: "Rural Market & Artisan Assessment", caption: "Documenting real livelihood and infrastructure challenges on the ground." },
  { src: "/media/programmes/ebonyi-inclusion-hut.jpg", pos: "50% 56%", category: "Needs Assessment", title: "Rural Household Inclusion Survey", caption: "Reaching vulnerable and mobility-challenged residents in remote areas." },
  { src: "/media/programmes/entre-team-mentorship.jpg", pos: "50% 52%", category: "Entrepreneurship", title: "Workshop Mentorship & Coordination", caption: "Founder Akuma Shedrack Chukwuebuka and facilitator coordinating with trainees during a skills cohort." },
  { src: "/media/programmes/entre-certificates.jpg", pos: "50% 48%", category: "Entrepreneurship", title: "Graduating Cohort Certification", caption: "Youths celebrating completion of VHAY skills and business training." },
  { src: "/media/programmes/entre-laptop-celebration.jpg", pos: "50% 35%", category: "Entrepreneurship", title: "Cohort Empowerment Celebration", caption: "Collective joy as graduates receive equipment and certification." },
  { src: "/media/programmes/founder-speaking.jpg", pos: "50% 24%", category: "Leadership", title: "Founder Address on Youth Leadership", caption: "Akuma Shedrack Chukwuebuka speaking on integrity and civic purpose." },
  { src: "/media/programmes/lead-conference-1.jpg", pos: "50% 48%", category: "Leadership", title: "Youth Leadership & Governance Forum", caption: "Equipping emerging leaders for accountable community transformation." },
];

export const VIDEO_CATEGORIES = [
  { id: "our-story", title: "Our Story", status: "available", src: "/media/videos/v_hero_video.mp4", desc: "Highlight documentary introducing VHAY’s empowerment, outreach, and youth transformation work." },
  { id: "education-impact", title: "Education & School Fees Support", status: "available", src: "/media/videos/school_fees_paid.mp4", desc: "Documented school fees settlement and learning support keeping disadvantaged youths in class." },
  { id: "awards-recognition", title: "Awards & Community Recognition", status: "available", src: "/media/videos/award_given.mp4", desc: "Milestone recognition celebrating community transformation and youth leadership impact." },
  { id: "meet-founder", title: "Meet the Founder", status: "upcoming", desc: "The inspiration, story, and development philosophy of Akuma Shedrack Chukwuebuka." },
  { id: "beneficiary-testimonials", title: "Beneficiary Testimonials", status: "upcoming", desc: "First-hand interviews from trainees who launched trades with VHAY startup equipment." },
  { id: "community-assessment", title: "Community Needs Assessment", status: "upcoming", desc: "Field footage from all 13 Ebonyi LGAs and Akaeze infrastructure documentation." },
  { id: "partnership-opportunities", title: "Partnership Opportunities", status: "upcoming", desc: "Briefing for international development agencies, donors, and corporate sponsors." },
];

export const FUTURE_COMMITMENTS = [
  "Expanding free vocational and digital skills training",
  "Increasing scholarship opportunities for disadvantaged children",
  "Strengthening healthcare outreach programmes",
  "Developing practical agricultural empowerment initiatives",
  "Supporting small businesses and young entrepreneurs",
  "Expanding environmental protection and sanitation advocacy",
  "Establishing stronger youth leadership and mentorship programmes",
  "Building partnerships that support sustainable community infrastructure",
  "Improving programme monitoring, evaluation, and institutional accountability",
  "Expanding our reach across Nigeria and other African countries",
];
