const serviceItems = [
  ["Software development", "Custom software, websites, web applications, business management systems, admin dashboards and customer portals."],
  ["API development and integration", "REST APIs, API documentation, third-party, payment and SMS API integration, and backend architecture."],
  ["Payment technology", "Gateway integration, mobile money, USSD payments, hosted checkout and payment automation."],
  ["Communication", "Bulk SMS systems, SMS gateway integration, email automation, communication APIs and contact management."],
  ["Digital marketing", "Social media marketing, growth services and marketing platform solutions."],
  ["Automation and bots", "WhatsApp automation, business automation, chatbots, automated communication and custom workflows."],
  ["Database and cloud", "Firebase, Firestore architecture, authentication, cloud backends and deployment."],
  ["Technical consultancy", "Technology consultation, digital transformation, software architecture, technical support and business technology solutions."],
];

const serviceItemsSw = [
  ["Utengenezaji wa programu", "Programu maalum, tovuti, programu za wavuti, mifumo ya biashara, dashibodi za usimamizi na tovuti za wateja."],
  ["Utengenezaji na uunganishaji wa API", "REST API, nyaraka za API, uunganishaji wa mifumo ya nje, malipo na SMS, pamoja na usanifu wa mifumo ya nyuma."],
  ["Teknolojia ya malipo", "Uunganishaji wa lango la malipo, fedha za simu, malipo ya USSD, ukurasa wa malipo na otomatiki ya malipo."],
  ["Mawasiliano", "Mifumo ya SMS nyingi, uunganishaji wa SMS, otomatiki ya barua pepe, API za mawasiliano na usimamizi wa mawasiliano."],
  ["Masoko ya kidijitali", "Masoko ya mitandao ya kijamii, huduma za ukuaji na suluhisho za majukwaa ya masoko."],
  ["Otomatiki na roboti za mazungumzo", "Otomatiki ya WhatsApp na biashara, roboti za mazungumzo, mawasiliano ya otomatiki na michakato maalum."],
  ["Hifadhidata na wingu", "Firebase, usanifu wa Firestore, uthibitishaji, mifumo ya nyuma ya wingu na uchapishaji."],
  ["Ushauri wa kiufundi", "Ushauri wa teknolojia, mabadiliko ya kidijitali, usanifu wa programu, msaada wa kiufundi na suluhisho za teknolojia ya biashara."],
];

const whyItems = [
  ["Innovation-led work", "We focus on developing digital products and practical technology solutions."],
  ["Modern solutions", "We use contemporary web, software and cloud technologies where they fit the work."],
  ["Customer focus", "We work around the needs of individuals, startups, businesses and organisations."],
  ["Scalable infrastructure", "We consider how a solution can grow with its use and requirements."],
  ["API-first approach", "APIs can connect products and services to other systems when needed."],
  ["Reliable support", "We aim to provide practical support around the solutions we deliver."],
  ["Continuous improvement", "Products and solutions can be refined as needs change."],
  ["Affordable and practical", "We aim for useful solutions that are appropriate to the problem and its context."],
];
const whyItemsSw = [
  ["Kazi inayoongozwa na ubunifu", "Tunazingatia kutengeneza bidhaa za kidijitali na suluhisho za teknolojia zinazotumika."],
  ["Suluhisho za kisasa", "Tunatumia teknolojia za sasa za wavuti, programu na wingu pale zinapofaa."],
  ["Kumjali mteja", "Tunazingatia mahitaji ya watu binafsi, waanzishaji, biashara na mashirika."],
  ["Miundombinu inayoweza kupanuka", "Tunazingatia jinsi suluhisho linavyoweza kukua kulingana na matumizi na mahitaji."],
  ["Mtazamo wa API kwanza", "API zinaweza kuunganisha bidhaa na huduma na mifumo mingine inapohitajika."],
  ["Msaada unaotegemewa", "Tunalenga kutoa msaada wa vitendo kwa suluhisho tunazowasilisha."],
  ["Uboreshaji endelevu", "Bidhaa na suluhisho zinaweza kuboreshwa kadri mahitaji yanavyobadilika."],
  ["Suluhisho nafuu na za vitendo", "Tunalenga suluhisho zenye manufaa na zinazolingana na tatizo na mazingira yake."],
];

const commonPages = {
  products: {
    title: "Products",
    description: "Meet the products in the Lazack Organisation ecosystem: Lazack Boost, SMSTAPSA, Mtaju Pay and Lazack APK Store.",
    heading: "Products built for digital needs",
    intro: "Lazack Organisation brings together distinct products for marketing, communication, payments and Android apps.",
  },
  about: {
    title: "About Us",
    description: "Learn about Lazack Organisation, its mission, vision, values and founder.",
    heading: "About Lazack Organisation",
    intro: "Lazack Organisation is a technology-focused organisation committed to developing innovative digital products and delivering technology solutions that simplify business operations, improve communication and enable digital growth.",
    body: "Lazack Organisation is the parent brand. LazackDevs is its software development arm, alongside products for social media marketing, communication, payments and Android apps.",
    sections: [
      { title: "Our mission", text: "To develop accessible, reliable and innovative technology solutions that empower individuals and businesses." },
      { title: "Our vision", text: "To become a recognised technology organisation delivering impactful digital solutions across Africa and beyond." },
      { title: "Our values", items: ["Innovation", "Integrity", "Excellence", "Reliability", "Customer satisfaction", "Continuous improvement", "Digital empowerment"] },
      { title: "Meet our founder", text: "Mr. Lazaro Mtaju (Lazack) is an entrepreneur, technology enthusiast and self-taught software developer who leads the technology and innovation work.", link: "/team", linkLabel: "Meet the founder" },
      { title: "Explore more", links: [["Why choose us", "/why-us"], ["Meet the team", "/team"], ["Frequently asked questions", "/faq"]] },
    ],
  },
  services: {
    title: "Services",
    description: "Software development, APIs, payment technology, communications, marketing, automation, cloud and consultancy.",
    heading: "Technology services for real needs",
    intro: "LazackDevs, the software development arm of Lazack Organisation, works across software, integrations and digital business tools.",
    services: serviceItems,
  },
  technology: {
    title: "Technology",
    description: "Explore the web, software, API and cloud technologies used across the Lazack Organisation ecosystem.",
    heading: "Technology we work with",
    intro: "Our technology toolkit spans web development, backend systems, databases, APIs and deployment.",
    sections: [
      { title: "Web", items: ["HTML5", "CSS3", "JavaScript"] },
      { title: "Backend", items: ["Node.js", "Express.js"] },
      { title: "Data and identity", items: ["Firebase", "Firestore"] },
      { title: "Integration", items: ["REST APIs"] },
      { title: "Collaboration and deployment", items: ["GitHub", "Vercel", "Render", "Cloud technologies"] },
    ],
  },
  projects: {
    title: "Projects",
    description: "Explore products in the Lazack Organisation digital ecosystem.",
    heading: "Products and projects",
    intro: "These live products are part of the Lazack Organisation ecosystem. Product feature details are not listed here unless verified on the live service.",
    projects: true,
    sections: [{ title: "LazackDevs", text: "The engineering arm develops websites, web apps, backend systems, APIs, database architecture, Firebase integrations, payment integrations and custom software." }],
  },
  "why-us": {
    title: "Why Lazack",
    description: "Learn about Lazack Organisation's practical, customer-focused approach to technology.",
    heading: "Why work with Lazack Organisation",
    intro: "We build and support digital products and technology solutions with attention to practical needs.",
    reasons: whyItems,
  },
  team: {
    title: "Our Team",
    description: "Meet the founder and CEO of Lazack Organisation.",
    heading: "The people behind Lazack Organisation",
    intro: "Lazack Organisation currently presents its founder and CEO.",
    founder: true,
  },
  faq: {
    title: "Frequently Asked Questions",
    description: "Answers about Lazack Organisation, its services, products and development team.",
    heading: "Frequently asked questions",
    intro: "A few answers about the organisation and its products and services.",
    faqs: [
      ["What is Lazack Organisation?", "Lazack Organisation is a technology-focused organisation in Tanzania. It is the parent brand for LazackDevs and products including Lazack Boost, SMSTAPSA, Mtaju Pay and Lazack APK Store."],
      ["What services does the company provide?", "Services include software development, API development and integration, payment technology, communication systems, digital marketing, automation, database and cloud work, and technical consultancy."],
      ["Does Lazack Organisation develop custom websites?", "Yes. Custom websites and web applications are among the software development services offered by LazackDevs."],
      ["Can businesses integrate Mtaju Pay?", "Mtaju Pay is described as payment infrastructure and integration for businesses and developers. Contact the team to discuss your integration."],
      ["Does SMSTAPSA provide SMS APIs?", "The supplied product description identifies SMSTAPSA as a bulk SMS and communication gateway with APIs. Contact the team to confirm current availability and details."],
      ["How can I access Lazack Boost?", "Visit boost.lazackorganisation.my.id. The site could not be reached during our check; availability may change."],
      ["Does the company provide software consultancy?", "Technical consultancy is among the services offered, including technology consultation, software architecture and technical support."],
      ["How can I contact the development team?", "Use the contact form or reach out through the alternative contact details shown on the contact page."],
    ],
  },
  contact: {
    title: "Contact",
    description: "Contact Lazack Organisation about software, products, integrations or technical consultancy.",
    heading: "Let’s talk about what you’re building",
    intro: "Tell us a little about your project or question. If message delivery is not configured, this form will not claim that your message was sent.",
    contact: true,
  },
  privacy: {
    title: "Privacy",
    description: "Privacy information about data submitted through the Lazack Organisation contact form.",
    heading: "Privacy notice",
    intro: "This notice explains the contact information this website may collect when you use its contact form.",
    sections: [
      { title: "Information collected", text: "The form asks for your name, email address, phone number, subject and message. Please avoid including sensitive personal information." },
      { title: "Why it is collected", text: "The information is requested so Lazack Organisation can understand and respond to your enquiry." },
      { title: "Who receives it", text: "No form delivery service has been configured yet. Do not submit a message expecting delivery until the owner configures one. Contact details provided directly through WhatsApp or email are received by those services." },
      { title: "Deletion requests", text: "To request deletion of information you have sent, contact Lazack Organisation using its official contact channel once configured." },
      { title: "Owner review", text: "The owner should review this notice against Tanzania’s Personal Data Protection Act and update it to reflect the configured delivery provider, retention practices and contact details." },
    ],
  },
};

const swPages = {
  products: {
    title: "Bidhaa",
    description: "Kutana na bidhaa za mfumo wa Lazack Organisation: Lazack Boost, SMSTAPSA, Mtaju Pay na Lazack APK Store.",
    heading: "Bidhaa zilizoundwa kwa mahitaji ya kidijitali",
    intro: "Lazack Organisation inaunganisha bidhaa tofauti za masoko, mawasiliano, malipo na programu za Android.",
  },
  about: {
    title: "Kuhusu Sisi",
    description: "Jifunze kuhusu Lazack Organisation, dhamira, maono, maadili na mwanzilishi wake.",
    heading: "Kuhusu Lazack Organisation",
    intro: "Lazack Organisation ni shirika linalolenga teknolojia, limejizatiti kutengeneza bidhaa bunifu za kidijitali na kutoa suluhisho za teknolojia zinazorahisisha shughuli za biashara, kuboresha mawasiliano na kuwezesha ukuaji wa kidijitali.",
    body: "Lazack Organisation ni chapa mama. LazackDevs ni kitengo chake cha utengenezaji wa programu, pamoja na bidhaa za masoko ya mitandao ya kijamii, mawasiliano, malipo na programu za Android.",
    sections: [
      { title: "Dhamira yetu", text: "Kutengeneza suluhisho za teknolojia zinazofikika, za kuaminika na bunifu zinazowawezesha watu binafsi na biashara." },
      { title: "Maono yetu", text: "Kuwa shirika la teknolojia linalotambulika kwa kutoa suluhisho za kidijitali zenye matokeo barani Afrika na kwingineko." },
      { title: "Maadili yetu", items: ["Ubunifu", "Uadilifu", "Ubora", "Uaminifu", "Kuridhika kwa wateja", "Uboreshaji endelevu", "Uwezeshaji wa kidijitali"] },
      { title: "Kutana na mwanzilishi", text: "Bw. Lazaro Mtaju (Lazack) ni mjasiriamali, mpenda teknolojia na mtengenezaji wa programu aliyejifunza mwenyewe, anayeongoza kazi za teknolojia na ubunifu.", link: "/team", linkLabel: "Kutana na mwanzilishi" },
      { title: "Gundua zaidi", links: [["Kwa nini utuchague", "/why-us"], ["Kutana na timu", "/team"], ["Maswali yanayoulizwa mara kwa mara", "/faq"]] },
    ],
  },
  services: {
    title: "Huduma",
    description: "Utengenezaji wa programu, API, malipo, mawasiliano, masoko, otomatiki, wingu na ushauri.",
    heading: "Huduma za teknolojia kwa mahitaji halisi",
    intro: "LazackDevs, kitengo cha utengenezaji wa programu cha Lazack Organisation, hufanya kazi kwenye programu, miunganisho na zana za biashara za kidijitali.",
    services: serviceItemsSw,
  },
  technology: {
    title: "Teknolojia",
    description: "Chunguza teknolojia za wavuti, programu, API na wingu zinazotumika katika mfumo wa Lazack Organisation.",
    heading: "Teknolojia tunazotumia",
    intro: "Zana zetu za teknolojia zinajumuisha uundaji wa wavuti, mifumo ya nyuma, hifadhidata, API na uchapishaji.",
    sections: [
      { title: "Wavuti", items: ["HTML5", "CSS3", "JavaScript"] },
      { title: "Mifumo ya nyuma", items: ["Node.js", "Express.js"] },
      { title: "Data na utambulisho", items: ["Firebase", "Firestore"] },
      { title: "Uunganishaji", items: ["REST API"] },
      { title: "Ushirikiano na uchapishaji", items: ["GitHub", "Vercel", "Render", "Teknolojia za wingu"] },
    ],
  },
  projects: {
    title: "Miradi",
    description: "Chunguza bidhaa za mfumo wa kidijitali wa Lazack Organisation.",
    heading: "Bidhaa na miradi",
    intro: "Bidhaa hizi za moja kwa moja ni sehemu ya mfumo wa Lazack Organisation. Maelezo ya vipengele hayajaorodheshwa hapa isipokuwa vimethibitishwa kwenye huduma husika.",
    projects: true,
    sections: [{ title: "LazackDevs", text: "Kitengo cha uhandisi hutengeneza tovuti, programu za wavuti, mifumo ya nyuma, API, usanifu wa hifadhidata, miunganisho ya Firebase na malipo, pamoja na programu maalum." }],
  },
  "why-us": {
    title: "Kwa Nini Lazack",
    description: "Jifunze kuhusu mtazamo wa vitendo na unaomjali mteja wa Lazack Organisation.",
    heading: "Kwa nini ufanye kazi na Lazack Organisation",
    intro: "Tunatengeneza na kusaidia bidhaa za kidijitali na suluhisho za teknolojia kwa kuzingatia mahitaji ya vitendo.",
    reasons: whyItemsSw,
  },
  team: {
    title: "Timu Yetu",
    description: "Kutana na mwanzilishi na Mkurugenzi Mtendaji wa Lazack Organisation.",
    heading: "Watu walio nyuma ya Lazack Organisation",
    intro: "Kwa sasa Lazack Organisation inamtambulisha mwanzilishi na Mkurugenzi Mtendaji wake.",
    founder: true,
  },
  faq: {
    title: "Maswali Yanayoulizwa Mara kwa Mara",
    description: "Majibu kuhusu Lazack Organisation, huduma, bidhaa na timu yake ya uendelezaji.",
    heading: "Maswali yanayoulizwa mara kwa mara",
    intro: "Majibu machache kuhusu shirika na bidhaa na huduma zake.",
    faqs: [
      ["Lazack Organisation ni nini?", "Lazack Organisation ni shirika la teknolojia nchini Tanzania. Ni chapa mama ya LazackDevs na bidhaa zikiwemo Lazack Boost, SMSTAPSA, Mtaju Pay na Lazack APK Store."],
      ["Kampuni inatoa huduma gani?", "Huduma zinajumuisha utengenezaji na uunganishaji wa programu na API, teknolojia ya malipo, mifumo ya mawasiliano, masoko ya kidijitali, otomatiki, hifadhidata na wingu, pamoja na ushauri wa kiufundi."],
      ["Je, Lazack Organisation hutengeneza tovuti maalum?", "Ndiyo. Tovuti na programu za wavuti maalum ni miongoni mwa huduma za utengenezaji wa programu zinazotolewa na LazackDevs."],
      ["Je, biashara zinaweza kuunganisha Mtaju Pay?", "Mtaju Pay imeelezwa kama miundombinu na uunganishaji wa malipo kwa biashara na watengenezaji. Wasiliana na timu kujadili uunganishaji wako."],
      ["Je, SMSTAPSA ina API za SMS?", "Maelezo yaliyotolewa ya bidhaa yanaeleza SMSTAPSA kama lango la SMS nyingi na mawasiliano lenye API. Wasiliana na timu kuthibitisha upatikanaji na maelezo ya sasa."],
      ["Ninawezaje kutumia Lazack Boost?", "Tembelea boost.lazackorganisation.my.id. Tovuti haikufunguka wakati wa ukaguzi wetu; upatikanaji unaweza kubadilika."],
      ["Je, kampuni inatoa ushauri wa programu?", "Ushauri wa kiufundi ni miongoni mwa huduma, ukiwemo ushauri wa teknolojia, usanifu wa programu na msaada wa kiufundi."],
      ["Ninawezaje kuwasiliana na timu ya uendelezaji?", "Tumia fomu ya mawasiliano au njia mbadala za mawasiliano zinazoonekana kwenye ukurasa wa mawasiliano."],
    ],
  },
  contact: {
    title: "Mawasiliano",
    description: "Wasiliana na Lazack Organisation kuhusu programu, bidhaa, miunganisho au ushauri wa kiufundi.",
    heading: "Tuongee kuhusu unachotengeneza",
    intro: "Tuambie kidogo kuhusu mradi au swali lako. Ikiwa mfumo wa kutuma ujumbe haujawekwa, fomu hii haitadai kuwa ujumbe wako umetumwa.",
    contact: true,
  },
  privacy: {
    title: "Faragha",
    description: "Taarifa za faragha kuhusu data inayotumwa kupitia fomu ya mawasiliano ya Lazack Organisation.",
    heading: "Ilani ya faragha",
    intro: "Ilani hii inaeleza maelezo ya mawasiliano ambayo tovuti hii inaweza kukusanya unapotumia fomu yake.",
    sections: [
      { title: "Taarifa zinazokusanywa", text: "Fomu inaomba jina, anwani ya barua pepe, nambari ya simu, mada na ujumbe. Epuka kutuma taarifa nyeti za kibinafsi." },
      { title: "Sababu ya kukusanya", text: "Taarifa zinaombwa ili Lazack Organisation iweze kuelewa na kujibu swali lako." },
      { title: "Anayepokea taarifa", text: "Huduma ya kutuma fomu bado haijawekwa. Usitume ujumbe ukitarajia ufike hadi mmiliki aweke huduma hiyo. Maelezo utakayotuma moja kwa moja kupitia WhatsApp au barua pepe hupokelewa na huduma hizo." },
      { title: "Maombi ya kufuta taarifa", text: "Kuomba kufuta taarifa ulizotuma, wasiliana na Lazack Organisation kupitia njia rasmi itakapowekwa." },
      { title: "Ukaguzi wa mmiliki", text: "Mmiliki anapaswa kukagua ilani hii kulingana na Sheria ya Ulinzi wa Taarifa Binafsi ya Tanzania na kuisasisha kulingana na mtoa huduma wa kutuma taarifa, utaratibu wa kuhifadhi na mawasiliano." },
    ],
  },
};

export const pages = { en: commonPages, sw: swPages };

export const navigation = {
  en: [
    ["Home", "/"], ["About", "/about"], ["Products", "/products"], ["Services", "/services"],
    ["Technology", "/technology"], ["Projects", "/projects"], ["Contact", "/contact"],
  ],
  sw: [
    ["Nyumbani", "/"], ["Kuhusu", "/about"], ["Bidhaa", "/products"], ["Huduma", "/services"],
    ["Teknolojia", "/technology"], ["Miradi", "/projects"], ["Mawasiliano", "/contact"],
  ],
};

