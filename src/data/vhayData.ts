export const SITE_META = {
  name: "Valorous Hope for African Youths",
  shortName: "VHAY",
  domain: "valoroushope.africa",
  whatsappNumber: "+234 813 045 5576",
  founder: "Akuma Shedrack Chukwuebuka",
  founded: "July 2022",
  nature: "Pan-African Non-Profit Organisation",
  tagline: "Building Hope. Inspiring Generations. Preserving Legacies.",
  motto: "Restoring Hope, Raising Leaders, Rebuilding Africa.",
  brandTagline: "One Africa, Reborn • Empowering Her Youths",
  vision:
    "To build a generation of empowered, responsible and productive African youths who can transform their communities, contribute meaningfully to society and shape a sustainable future for Africa.",
  mission:
    "To restore hope, develop leadership, promote entrepreneurship, expand access to education and healthcare, and support sustainable community development through inclusive, transparent and people-centred interventions.",
};

export const SOCIAL_LINKS = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61585949947693&mibextid=ZbWKwL",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/valoroushope?igsh=MXdwaXhkdTI1ZGpxcQ==",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@valorousafrica?_r=1&_t=ZS-9CSoaRnTCfl",
  },
  {
    id: "x",
    label: "X (Twitter)",
    href: "https://x.com/valorousafrica?s=11",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/2348130455576",
  },
] as const;

export const ABOUT_PARAGRAPHS = [
  "Valorous Hope for African Youths (VHAY) is a youth-focused, Pan-African nonprofit organisation established to address some of the fundamental social, economic, educational, healthcare and environmental challenges limiting human development across African communities.",
  "The organisation is founded on the conviction that Africa’s greatest resource is its people, particularly its young population, and that meaningful development cannot happen without investing in their knowledge, skills, health, opportunities and capacity to lead.",
  "VHAY exists to bridge the gap between potential and opportunity by providing practical interventions that respond to real community needs. Through youth empowerment, vocational and entrepreneurial development, educational assistance, healthcare support, agricultural advancement, environmental sustainability and leadership development, the organisation works to create opportunities for individuals and communities to become more self-reliant, productive and resilient.",
  "Our approach goes beyond temporary assistance. We believe that giving someone immediate support is important, but equipping that person with the knowledge, resources and opportunities to improve their circumstances creates a more sustainable impact.",
  "We are committed to reaching underserved young people, vulnerable households, women, children, persons with disabilities and communities that are frequently excluded from development opportunities.",
  "VHAY is driven by a simple but powerful belief: people should not be defined by the limitations of their circumstances but empowered by the opportunities available to them.",
];

export const AFRICAN_CHALLENGE_INTRO = [
  "Africa possesses enormous human and natural resources, yet millions of people continue to experience challenges that prevent them from achieving their full potential.",
  "The challenges are interconnected. Unemployment is often linked to inadequate skills development. Poverty affects access to education and healthcare. Poor agricultural productivity contributes to food insecurity, while environmental degradation threatens livelihoods and public health.",
];

export const AFRICAN_CHALLENGE_STATS = [
  {
    value: "426 million",
    label: "Young Africans",
    detail:
      "Africa accounts for approximately 426 million young people, representing 22.6% of the global youth population, according to ILOSTAT’s 2025 publication.",
  },
  {
    value: "70.9 million",
    label: "Young people outside employment, education or training",
    detail:
      "An estimated 70.9 million African young people were classified as NEET in 2025, representing 23.2% of the continent’s youth population.",
  },
  {
    value: "32%",
    label: "Safely managed drinking water access",
    detail:
      "Only 32% of the population in sub-Saharan Africa had access to safely managed drinking water services in 2024.",
  },
  {
    value: "65%",
    label: "Lack basic sanitation services",
    detail:
      "Approximately 65% of the population in sub-Saharan Africa lacked basic sanitation services in 2024.",
  },
];

export const AFRICAN_CHALLENGE_SOURCES =
  "Sources: International Labour Organization (ILOSTAT), 2025; United Nations, 2026 Sustainable Development Goal reporting.";

export const AFRICAN_CHALLENGE_CLOSING = [
  "These statistics are not merely numbers. They represent young people whose abilities remain underdeveloped, families struggling to meet basic needs, communities without adequate infrastructure and individuals whose opportunities are restricted by circumstances beyond their control.",
  "VHAY recognises that these challenges require more than promises. They require consistent interventions, responsible partnerships, measurable outcomes and long-term commitment.",
];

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

export const IMPACT_METRICS: StatItem[] = [
  {
    target: 500,
    suffix: "+",
    label: "Ebonyians Empowered",
    detail: "Through vocational, digital & livelihood interventions",
  },
  {
    target: 600,
    suffix: "+",
    label: "Medical Outreach Reach",
    detail: "People reached via health interventions",
  },
  {
    target: 13,
    suffix: "",
    label: "African Countries",
    detail: "Continental organisational reach & engagement",
  },
  {
    target: 28,
    suffix: "",
    label: "Nigerian States",
    detail: "National representation across Nigeria",
  },
  {
    target: 15,
    suffix: "",
    label: "Practical Skill Areas",
    detail: "Vocational & practical training tracks",
  },
  {
    target: 13,
    suffix: "",
    label: "Ebonyi LGAs Assessed",
    detail: "Statewide needs assessment (Oct 2025)",
  },
];

export const IMPACT_BULLETS = [
  "Over 500 Ebonyians empowered through various interventions and support initiatives.",
  "Organisational reach and engagement across 13 African countries and 28 Nigerian states, as reflected in earlier organisational records.",
  "Skills development initiatives covering approximately 15 vocational and practical skill areas.",
  "Provision of productive equipment, including laptops, sewing machines and other vocational tools, to support beneficiaries in developing livelihoods.",
  "Medical outreach programmes that have reached more than 600 people through health-related interventions.",
  "Educational assistance and scholarship support for disadvantaged students.",
  "Community engagement and visits to vulnerable individuals, including persons with special needs.",
  "Needs assessment exercises covering all 13 Local Government Areas of Ebonyi State in October 2025.",
];

export const IMPACT_STORY = {
  fundingNote:
    "Our interventions have been supported primarily through the personal contributions of the founder, volunteers and individual supporters rather than established institutional grant funding. This is an important part of our organisational story: VHAY began with a commitment to serve, even when resources were limited.",
  philosophyNote:
    "Our impact philosophy is not to exaggerate what we have achieved, but to demonstrate what is possible when compassion is supported by action, integrity and commitment.",
  verificationNote:
    "Organisational statistics should be supported by beneficiary registers, programme reports, distribution records and geographical activity records when used in formal grant applications.",
};

export interface AgendaPillar {
  num: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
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
      "Equipping young Africans with practical, technical, digital and vocational skills that improve employability, encourage self-reliance and create opportunities for productive livelihoods.",
    detail:
      "Our interventions include vocational training, skills development, mentorship, apprenticeship opportunities and the provision of essential working equipment.",
    image: "/media/programmes/skills-laptop-handover.jpg",
    imageAlt: "VHAY founder handing an HP Notebook laptop to a youth empowerment beneficiary",
    imagePosition: "50% 25%",
    interventions: [
      "Vocational and technical skills training",
      "Digital and practical technology training",
      "Mentorship and apprenticeship opportunities",
      "Provision of essential working and production equipment",
    ],
    solves: "Unemployment, lack of practical skills, and limited access to startup tools.",
    benefits: "Improved employability, self-reliance, and productive livelihoods.",
  },
  {
    num: "02",
    slug: "education-scholarships",
    title: "Education and Scholarship Support",
    shortTitle: "Education & Scholarships",
    summary:
      "Promoting access to inclusive and quality education by supporting disadvantaged students, children from low-income households and those at risk of dropping out of school.",
    detail:
      "We seek to reduce educational barriers through scholarships, educational materials, learning support and opportunities for continued education.",
    image: "/media/programmes/edu-school-group.jpg",
    imageAlt: "VHAY field team with school children during an educational outreach",
    imagePosition: "50% 68%",
    interventions: [
      "Scholarships for disadvantaged students",
      "Distribution of educational materials and uniforms",
      "Learning support for low-income households",
      "Retention advocacy for students at risk of dropping out",
    ],
    solves: "Financial barriers and unequal access to inclusive, quality education.",
    benefits: "Reduced school dropouts and sustained opportunities for continued learning.",
  },
  {
    num: "03",
    slug: "healthcare-medical",
    title: "Healthcare and Medical Support",
    shortTitle: "Healthcare & Medical Support",
    summary:
      "Improving access to basic healthcare services, particularly among underserved and vulnerable populations.",
    detail:
      "Our approach includes medical outreaches, health education, preventive healthcare, medical assistance and support for individuals who struggle to afford essential healthcare services.",
    image: "/media/programmes/med-outreach-field.jpg",
    imageAlt: "Volunteer healthcare professionals conducting free community consultations",
    imagePosition: "50% 58%",
    interventions: [
      "Free community medical outreaches (including Ifite Ogwari, Anambra)",
      "Health education and preventive healthcare",
      "Medical screening and essential consultations",
      "Support for vulnerable individuals unable to afford basic care",
    ],
    solves: "Barriers to basic healthcare and medical affordability among vulnerable groups.",
    benefits: "Improved preventive health awareness and access to essential care.",
  },
  {
    num: "04",
    slug: "agricultural-development",
    title: "Agricultural Development",
    shortTitle: "Agricultural Development",
    summary:
      "Strengthening food security and rural livelihoods by encouraging sustainable agriculture, supporting smallholder farmers and promoting agricultural entrepreneurship.",
    detail:
      "We envision communities where agriculture becomes a viable source of income, employment, food security and economic development.",
    image: "/media/programmes/agric-livestock-1.jpg",
    imageAlt: "VHAY representative engaging young livestock farmers in the field",
    imagePosition: "50% 75%",
    interventions: [
      "Sustainable agriculture sensitisation and training",
      "Support for smallholder farmers and livestock producers",
      "Promoting youth agricultural entrepreneurship",
      "Rural food security and agribusiness awareness",
    ],
    solves: "Poor agricultural productivity, rural unemployment, and food insecurity.",
    benefits: "Viable rural income, youth employment, and stronger community food security.",
  },
  {
    num: "05",
    slug: "environmental-sustainability",
    title: "Environmental Sustainability",
    shortTitle: "Environmental Sustainability",
    summary:
      "Promoting environmental responsibility, climate awareness, proper waste management, environmental education and sustainable natural resource management.",
    detail:
      "We recognise that healthy communities depend on healthy environments and that environmental protection must be part of Africa’s development priorities.",
    image: "/media/programmes/ebonyi-elders-dialogue.jpg",
    imageAlt: "VHAY team discussing community sanitation and environmental needs with local leaders",
    imagePosition: "50% 62%",
    interventions: [
      "Environmental education and climate awareness",
      "Proper waste management and community sanitation",
      "Sustainable natural resource stewardship",
      "Youth-led community environmental initiatives",
    ],
    solves: "Environmental degradation, poor waste management, and climate vulnerability.",
    benefits: "Healthier environments, cleaner communities, and long-term ecological resilience.",
  },
  {
    num: "06",
    slug: "entrepreneurship-economic",
    title: "Entrepreneurship and Economic Development",
    shortTitle: "Entrepreneurship & Economy",
    summary:
      "Supporting young people and aspiring entrepreneurs to transform ideas and practical skills into sustainable businesses.",
    detail:
      "Through enterprise development, business education, mentorship, access to productive equipment and support for small businesses, VHAY seeks to encourage job creation and strengthen local economies.",
    image: "/media/programmes/entre-certificates.jpg",
    imageAlt: "VHAY graduating entrepreneurs proudly holding their training certificates",
    imagePosition: "50% 48%",
    interventions: [
      "Enterprise development and business education",
      "Small business mentorship and financial literacy",
      "Access to productive startup equipment",
      "Support for emerging local entrepreneurs",
    ],
    solves: "Gaps between acquiring a skill and launching a sustainable local business.",
    benefits: "Job creation, household income stability, and stronger local economies.",
  },
  {
    num: "07",
    slug: "leadership-transformation",
    title: "Leadership Development and Community Transformation",
    shortTitle: "Leadership & Governance",
    summary:
      "Developing responsible, ethical and community-minded leaders who understand the importance of service, accountability, inclusion and sustainable development.",
    detail:
      "We promote youth participation, leadership mentorship, civic responsibility, community engagement and the development of future leaders.",
    image: "/media/programmes/founder-speaking.jpg",
    imageAlt: "VHAY founder speaking on youth leadership and civic transformation",
    imagePosition: "50% 24%",
    interventions: [
      "Leadership mentorship and ethical formation",
      "Civic responsibility and youth participation",
      "Inclusive community dialogue and engagement",
      "Accountability and service-driven leadership development",
    ],
    solves: "Limited youth civic participation and ethical leadership gaps.",
    benefits: "Responsible, inclusive, and accountable community transformation.",
  },
];

export const AGENDA_INTEGRATION_NOTE = {
  body: "These seven pillars are designed to complement one another. Skills acquisition without access to economic opportunities may not produce lasting change. Education without healthcare support can leave vulnerable children behind. Agricultural development without environmental sustainability can undermine future productivity.",
  conclusion: "VHAY therefore adopts an integrated approach to community development.",
};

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

export interface SdgItem {
  num: number;
  title: string;
  desc: string;
  color: string;
  isCorePriority: boolean;
}

export const SDG_ALIGNMENTS: SdgItem[] = [
  { num: 1, title: "No Poverty", desc: "Reducing poverty through skills acquisition, economic empowerment and livelihood development.", color: "#E5243B", isCorePriority: true },
  { num: 2, title: "Zero Hunger", desc: "Supporting sustainable agriculture, food security and improved nutrition.", color: "#DDA63A", isCorePriority: true },
  { num: 3, title: "Good Health and Well-being", desc: "Improving access to healthcare, preventive services and medical support.", color: "#4C9F38", isCorePriority: true },
  { num: 4, title: "Quality Education", desc: "Supporting inclusive education, scholarships and lifelong learning.", color: "#C5192D", isCorePriority: true },
  { num: 5, title: "Gender Equality", desc: "Expanding equal opportunities for women and girls in education, skills development and economic participation.", color: "#FF3A21", isCorePriority: true },
  { num: 6, title: "Clean Water and Sanitation", desc: "Promoting community water access, hygiene education, sanitation and environmental health.", color: "#26BDE2", isCorePriority: true },
  { num: 7, title: "Affordable and Clean Energy", desc: "Supporting awareness and future community initiatives around clean and sustainable energy.", color: "#FCC30B", isCorePriority: false },
  { num: 8, title: "Decent Work and Economic Growth", desc: "Encouraging entrepreneurship, vocational skills, productive employment and decent livelihoods.", color: "#A21942", isCorePriority: true },
  { num: 9, title: "Industry, Innovation and Infrastructure", desc: "Promoting practical innovation, digital skills and productive enterprise development.", color: "#FD6925", isCorePriority: false },
  { num: 10, title: "Reduced Inequalities", desc: "Reaching underserved populations and expanding opportunities for vulnerable groups.", color: "#DD1367", isCorePriority: true },
  { num: 11, title: "Sustainable Cities and Communities", desc: "Encouraging resilient, inclusive and environmentally responsible communities.", color: "#FD9D24", isCorePriority: false },
  { num: 12, title: "Responsible Consumption and Production", desc: "Promoting responsible resource use, waste management and sustainable production.", color: "#BF8B2E", isCorePriority: true },
  { num: 13, title: "Climate Action", desc: "Encouraging environmental awareness, climate education and community resilience.", color: "#3F7E44", isCorePriority: true },
  { num: 14, title: "Life Below Water", desc: "Supporting broader environmental stewardship, including awareness of water pollution and protection of aquatic ecosystems.", color: "#0A97D9", isCorePriority: false },
  { num: 15, title: "Life on Land", desc: "Encouraging biodiversity conservation, tree planting, sustainable land use and ecosystem protection.", color: "#56C02B", isCorePriority: true },
  { num: 16, title: "Peace, Justice and Strong Institutions", desc: "Promoting ethical leadership, accountability, transparency, inclusion and responsible citizenship.", color: "#00689D", isCorePriority: true },
  { num: 17, title: "Partnerships for the Goals", desc: "Building collaborations with governments, businesses, development institutions, NGOs and individuals.", color: "#19486A", isCorePriority: true },
];

export const SDG_DISCLAIMER =
  "Note: These are areas of alignment and intended contribution, not a claim that VHAY currently operates a dedicated programme under every SDG. SDGs 1–6, 8, 10, 12, 13, 15, 16 and 17 have particularly strong connections to its established programme areas.";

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
  {
    name: "Integrity",
    desc: "We believe that trust is the foundation of meaningful development. Every resource, partnership and intervention should be handled honestly and responsibly.",
  },
  {
    name: "Transparency",
    desc: "We are committed to openness in our activities, decision-making, resource utilisation and reporting of results.",
  },
  {
    name: "Accountability",
    desc: "We recognise our responsibility to beneficiaries, supporters, partners and the communities we serve.",
  },
  {
    name: "Compassion",
    desc: "We believe that every individual deserves dignity, respect and an opportunity to live a meaningful life, regardless of their background.",
  },
  {
    name: "Inclusiveness",
    desc: "We are committed to reaching underserved populations without discrimination and creating opportunities for those who are frequently left behind.",
  },
  {
    name: "Empowerment",
    desc: "We believe in equipping people with the skills, knowledge and resources to become independent and productive.",
  },
  {
    name: "Service and Commitment",
    desc: "We believe leadership is an opportunity to serve, not a privilege to exploit.",
  },
  {
    name: "Sustainability",
    desc: "We prioritise interventions that create lasting benefits rather than temporary solutions that disappear after an outreach or project.",
  },
];

export const SIGNIFICANCE_INTRO =
  "VHAY recognises that Africa does not lack potential. What many communities lack is sufficient access to the opportunities, systems and resources needed to translate that potential into progress. Our significance lies in addressing these gaps through practical, people-centred development.";

export const SIGNIFICANCE_GROUPS = [
  {
    group: "For young people",
    benefit:
      "We create pathways from unemployment and limited opportunities towards skills, entrepreneurship, productivity and responsible leadership.",
  },
  {
    group: "For women and girls",
    benefit:
      "We promote access to education, vocational opportunities and economic participation.",
  },
  {
    group: "For children",
    benefit:
      "We support educational opportunities, healthcare access and a better foundation for their future.",
  },
  {
    group: "For vulnerable households",
    benefit:
      "We provide humanitarian assistance and interventions that help reduce the burden of poverty and social exclusion.",
  },
  {
    group: "For rural communities",
    benefit:
      "We encourage agricultural productivity, environmental protection and community-driven development.",
  },
  {
    group: "For African society",
    benefit:
      "We invest in a generation that can contribute meaningfully to economic growth, social stability and responsible governance.",
  },
];

export const SIGNIFICANCE_CLOSING =
  "We understand that sustainable African development cannot be achieved by governments or nonprofit organisations working in isolation. It requires collective responsibility, strong institutions, responsible citizens and partnerships that are genuinely committed to improving lives.";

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

export const PARTNER_CATEGORIES = [
  "International development organisations and grant-making institutions.",
  "Government agencies and development partners.",
  "Corporate organisations and private-sector institutions.",
  "Universities, research institutions and vocational training centres.",
  "Healthcare institutions and medical professionals.",
  "Agricultural organisations and environmental institutions.",
  "Philanthropists, foundations and individuals committed to social development.",
  "Local community leaders, volunteers and civil society organisations.",
];

export const PARTNERSHIP_COPY = {
  intro:
    "We recognise that the challenges facing African communities are too significant for any single organisation to address alone.",
  beyondFinance:
    "We seek partnerships that go beyond financial contributions to include technical expertise, research, institutional support, mentorship, equipment, capacity development and opportunities for programme expansion.",
  stewardship:
    "We are committed to responsible stewardship of every contribution and to strengthening the systems required to demonstrate how resources are used and what outcomes they produce.",
};

export const FUTURE_COMMITMENTS = [
  {
    num: "01",
    title: "Expanding youth empowerment",
    desc: "Establishing structured vocational and digital skills programmes, apprenticeship opportunities and entrepreneurship development initiatives across more African communities.",
  },
  {
    num: "02",
    title: "Building educational opportunities",
    desc: "Expanding scholarship programmes, educational assistance and support for children and young people from disadvantaged backgrounds.",
  },
  {
    num: "03",
    title: "Strengthening community healthcare",
    desc: "Developing sustainable medical outreach programmes, preventive health education and partnerships with healthcare institutions to reach underserved populations.",
  },
  {
    num: "04",
    title: "Advancing sustainable agriculture",
    desc: "Supporting smallholder farmers, agricultural cooperatives, modern farming practices and youth participation in agribusiness.",
  },
  {
    num: "05",
    title: "Promoting environmental protection",
    desc: "Expanding climate education, waste management, sanitation awareness, tree planting and community environmental initiatives.",
  },
  {
    num: "06",
    title: "Supporting entrepreneurship and job creation",
    desc: "Establishing enterprise support programmes that combine business training, mentorship, productive equipment and access to opportunities.",
  },
  {
    num: "07",
    title: "Developing future leaders",
    desc: "Building leadership development platforms that promote ethical values, community participation, accountability and responsible citizenship.",
  },
  {
    num: "08",
    title: "Expanding our geographical reach",
    desc: "Strengthening our existing presence across Nigeria and Africa while building relationships with credible international development institutions.",
  },
  {
    num: "09",
    title: "Establishing sustainable development partnerships",
    desc: "Seeking grants, institutional funding, technical assistance and private-sector partnerships to strengthen the scale and sustainability of our interventions.",
  },
  {
    num: "10",
    title: "Institutional strengthening and accountability",
    desc: "Developing stronger monitoring and evaluation systems, beneficiary databases, transparent financial reporting and measurable programme indicators to ensure that every intervention produces verifiable outcomes.",
  },
];

export const FUTURE_AMBITION =
  "Our long-term ambition is to build an organisation capable of developing sustainable programmes that can be replicated across communities and adapted to the unique needs of different African populations.";

export const VHAY_PROMISE = [
  "At Valorous Hope for African Youths, we understand that development is not measured by the number of promises made, the size of an organisation’s publicity or the recognition it receives.",
  "It is measured by the lives improved, the opportunities created, the communities strengthened and the positive changes that continue long after an intervention has ended.",
  "We may not yet have all the resources required to address the enormous challenges confronting our continent, but we remain committed to doing what we can with the resources available to us, while building partnerships that can help us do more.",
  "We believe that a young person equipped with a skill can become an entrepreneur. A child given access to education can become a future leader. A farmer supported with the right resources can strengthen food security. A community given access to healthcare and environmental education can become healthier and more resilient.",
  "These are not merely development aspirations; they are investments in human dignity, opportunity and the future of Africa.",
];

export const REFERENCE_FRAMEWORK = {
  intro:
    "For institutional credibility, grant applications and website publication, VHAY grounds its continental context and programme framing in authoritative international references:",
  references: [
    "United Nations – The 17 Sustainable Development Goals",
    "United Nations – 2030 Agenda for Sustainable Development",
    "ILO – Empowering Africa’s Youth: Vocational Training and Employment (2025)",
    "United Nations – 2026 Sustainable Development Reporting on Water and Sanitation",
  ],
  recommendation:
    "Institutional standard: VHAY maintains a clear distinction between completed interventions, ongoing programmes and future commitments, ensuring geographical reach, beneficiary numbers and programme outcomes are supported by verifiable records.",
};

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
