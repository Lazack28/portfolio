import "./styles/main.css";
import { createIcons, icons } from "lucide";
import { products, services } from "./data/company";
import { getRoute, navigate, preserveLanguageSwitch } from "./utils/router";
import type { Language } from "./types";

const app = document.querySelector<HTMLDivElement>("#app")!;

const copy = {
  en: {
    nav: ["Home","About","Products","Services","Technology","Projects","Why Us","Team","FAQ","Contact"],
    paths: ["/","/about","/products","/services","/technology","/projects","/why-us","/team","/faq","/contact"],
    menu:"Menu", contact:"Contact Our Team", explore:"Explore Our Services", discover:"Discover Our Products",
    cta:"Building Digital Solutions, Empowering the Future.",
  },
  sw: {
    nav: ["Nyumbani","Kutuhusu","Bidhaa","Huduma","Teknolojia","Miradi","Kwa Nini Sisi","Timu","Maswali","Wasiliana"],
    paths: ["/sw/","/sw/about","/sw/products","/sw/services","/sw/technology","/sw/projects","/sw/why-us","/sw/team","/sw/faq","/sw/contact"],
    menu:"Orodha", contact:"Wasiliana na Timu", explore:"Gundua Huduma Zetu", discover:"Gundua Bidhaa Zetu",
    cta:"Tunajenga Suluhu za Kidijitali, Tukiwezesha Mustakabali.",
  }
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]!));
}

function header(language: Language, page: string): string {
  const c = copy[language];
  const prefix = language === "sw" ? "/sw" : "";
  return `<header class="header" id="top">
    <div class="nav-wrap">
      <a class="brand" href="${prefix}/" aria-label="Lazack Organisation"><span class="brand-mark">LO</span><span><strong>LAZACK</strong><small>ORGANISATION</small></span></a>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="main-nav"><i data-lucide="menu"></i><span>${c.menu}</span></button>
      <nav id="main-nav" aria-label="Main navigation">${c.nav.map((label,i) => {
        const path = c.paths[i];
        const active = page === (path.replace(/^\/sw/, "") || "/") ? " active" : "";
        return `<a class="${active}" href="${path}">${label}</a>`;
      }).join("")}</nav>
      <div class="nav-tools"><button class="language" type="button" data-language="${language === "en" ? "sw" : "en"}" aria-label="Switch language">${language === "en" ? "SW" : "EN"}</button><a class="nav-contact" href="${prefix}/contact">${c.contact}<i data-lucide="arrow-up-right"></i></a></div>
    </div>
  </header>`;
}

function footer(language: Language): string {
  const sw = language === "sw";
  const prefix = sw ? "/sw" : "";
  return `<footer class="footer"><div class="footer-grid"><div><a class="brand brand-light" href="${prefix}/"><span class="brand-mark">LO</span><span><strong>LAZACK</strong><small>ORGANISATION</small></span></a><p>${sw ? "Jukwaa la teknolojia na ubunifu wa Tanzania." : "Tanzania-based technology and innovation organisation."}</p></div><div><h3>${sw ? "Utafutaji" : "Explore"}</h3><a href="${prefix}/about">${sw ? "Kutuhusu" : "About"}</a><a href="${prefix}/products">${sw ? "Bidhaa" : "Products"}</a><a href="${prefix}/services">${sw ? "Huduma" : "Services"}</a></div><div><h3>${sw ? "Ecosystem" : "Ecosystem"}</h3><a href="${prefix}/projects">${sw ? "Miradi" : "Projects"}</a><a href="${prefix}/technology">${sw ? "Teknolojia" : "Technology"}</a><a href="${prefix}/privacy">${sw ? "Faragha" : "Privacy"}</a></div><div><h3>${sw ? "Anzisha mazungumzo" : "Start a conversation"}</h3><a class="footer-cta" href="${prefix}/contact">${sw ? "Wasiliana nasi" : "Contact us"} <i data-lucide="arrow-right"></i></a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Lazack Organisation</span><span>${copy[language].cta}</span></div></footer>`;
}

function pageShell(language: Language, page: string, eyebrow: string, title: string, intro: string, body: string): string {
  return `${header(language, page)}<main><section class="page-hero"><div class="wrap"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${intro}</p></div></section>${body}${footer(language)}</main>`;
}

function home(language: Language): string {
  const sw = language === "sw";
  const prefix = sw ? "/sw" : "";
  const c = copy[language];
  const body = `<section class="hero"><div class="hero-grid wrap"><div><p class="eyebrow">${sw ? "Teknolojia. Ubunifu. Mabadiliko ya Kidijitali." : "Technology. Innovation. Digital Transformation."}</p><h1>${sw ? "Tukijenga Kesho Kupitia Teknolojia na Ubunifu wa Kidijitali." : "Building the Future Through Technology & Digital Innovation."}</h1><p class="hero-lede">${sw ? "Lazack Organisation ni shirika la teknolojia linalotoa suluhu za ubunifu, ukuzaji wa programu, teknolojia ya malipo, mifumo ya mawasiliano na zana za otomatiki." : "Lazack Organisation is a technology-driven organisation delivering innovative digital solutions, software development, payment technologies, communication systems and business automation tools."}</p><div class="hero-actions"><a class="button" href="${prefix}/services">${c.explore}<i data-lucide="arrow-up-right"></i></a><a class="button button-outline" href="${prefix}/contact">${c.contact}</a></div><a class="text-link hero-link" href="${prefix}/products">${c.discover}<i data-lucide="arrow-right"></i></a></div><div class="ecosystem" aria-label="Lazack Organisation ecosystem"><div class="ecosystem-center"><span>LAZACK</span><strong>ORGANISATION</strong></div><span class="node n1">LazackDevs</span><span class="node n2">Boost</span><span class="node n3">SMSTAPSA</span><span class="node n4">Mtaju Pay</span><span class="node n5">APK Store</span></div></div></section>
  <section class="section"><div class="wrap intro-grid"><div><p class="eyebrow eyebrow-purple">${sw ? "Shirika la mzazi" : "The parent organisation"}</p><h2>${sw ? "Ecosystem moja. Suluhu nyingi." : "One ecosystem. Many digital solutions."}</h2></div><p>${sw ? "Lazack Organisation ni chapa kuu ya teknolojia inayounganisha LazackDevs, Lazack Boost, SMSTAPSA, Mtaju Pay na Lazack APK Store." : "Lazack Organisation is the parent brand bringing together LazackDevs, Lazack Boost, SMSTAPSA, Mtaju Pay and Lazack APK Store."}</p></div></section>
  <section class="section section-soft"><div class="wrap"><div class="section-heading"><div><p class="eyebrow eyebrow-purple">${sw ? "Bidhaa" : "Our products"}</p><h2>${sw ? "Ecosystem ya Lazack" : "The Lazack ecosystem"}</h2></div><a class="text-link" href="${prefix}/products">${sw ? "Tazama bidhaa zote" : "View all products"}<i data-lucide="arrow-right"></i></a></div><div class="product-grid">${products.map((p,i)=>`<article class="product-card ${i===0?"featured":""}"><div class="product-head"><span class="product-symbol">${p.symbol}</span><span>${sw?p.swCategory:p.category}</span></div><h3>${p.name}</h3><p>${sw?p.swDescription:p.description}</p>${p.url?`<a href="${p.url}" target="_blank" rel="noopener noreferrer">${sw?"Tembelea":"Visit product"}<i data-lucide="arrow-up-right"></i></a>`:"<span>By Lazack Organisation</span>"}</article>`).join("")}</div></div></section>
  <section class="section"><div class="wrap"><div class="section-heading"><div><p class="eyebrow eyebrow-purple">${sw?"Huduma":"What we do"}</p><h2>${sw?"Uwezo wa kiufundi":"Professional services"}</h2></div><a class="text-link" href="${prefix}/services">${sw?"Tazama zote":"View all services"}<i data-lucide="arrow-right"></i></a></div><div class="service-grid">${services.map(s=>`<article class="service-card"><i data-lucide="${s.icon}"></i><h3>${sw?s.swTitle:s.title}</h3><p>${sw?s.swDescription:s.description}</p></article>`).join("")}</div></div></section>
  <section class="section section-navy"><div class="wrap split-section"><div><p class="eyebrow">${sw?"Kwa nini Lazack":"Why Lazack Organisation"}</p><h2>${sw?"Ubunifu unaounganishwa na utekelezaji unaotegemeka.":"Innovation backed by dependable delivery."}</h2></div><div><p>${sw?"Tunachanganya mtazamo wa biashara, uhandisi wa ubora na suluhu zinazoweza kukua kwa sekta na taasisi za Tanzania na duniani.":"We combine business understanding, engineering quality and scalable solutions for organisations in Tanzania and beyond."}</p><a class="button button-light" href="${prefix}/why-us">${sw?"Gundua mbinu yetu":"Discover our approach"}<i data-lucide="arrow-right"></i></a></div></div><div class="wrap mission-grid"><article><span>${sw?"DHAMIRA":"MISSION"}</span><p>${sw?"Kutoa suluhu za kidijitali zinazofanya biashara na jamii kufanikiwa zaidi.":"To deliver digital solutions that help businesses and communities achieve more."}</p></article><article><span>${sw?"MAONO":"VISION"}</span><p>${sw?"Kuwa ecosystem inayoongoza mabadiliko ya kidijitali barani Afrika na zaidi.":"To lead digital transformation through a trusted technology ecosystem across Africa and beyond."}</p></article></div></section>
  <section class="closing-cta"><div class="wrap closing-grid"><div><p class="eyebrow">${sw?"Hatua inayofuata":"Your next initiative"}</p><h2>${sw?"Hebu tujenge suluhu yenye athari.":"Let us build something meaningful."}</h2></div><a class="button button-light" href="${prefix}/contact">${sw?"Anza mazungumzo":"Start a conversation"}<i data-lucide="arrow-right"></i></a></div></section>`;
  return `${header(language, "/")}<main>${body}</main>${footer(language)}`;
}

function genericPage(language: Language, page: string): string {
  const sw = language === "sw";
  if (page === "/about") return pageShell(language,page,sw?"KUTUHUSU":"ABOUT US",sw?"Teknolojia yenye kusudi.":"Purpose-built technology.",sw?"Kujua Lazack Organisation na nafasi yetu katika mabadiliko ya kidijitali.":"Learn about Lazack Organisation and our role in digital transformation.",`<section class="section"><div class="wrap content-grid"><article><p class="eyebrow eyebrow-purple">${sw?"Kampuni":"Organisation"}</p><h2>${sw?"Mtengenezaji wa ecosystem ya suluhu za kidijitali":"A parent for practical digital solutions"}</h2><p>${sw?"Lazack Organisation ni ecosystem ya teknolojia ya Tanzania inayojumuisha zana na huduma za programu, mawasiliano, malipo na masoko.":"Lazack Organisation is a Tanzanian technology ecosystem spanning software development, communication, payments and marketing."}</p></article><article><p class="eyebrow eyebrow-purple">${sw?"Mwanzilishi na Mkurugenzi Mkuu":"Founder & CEO"}</p><h2>Mr. Lazaro Mtaju</h2><p>${sw?"Mwanzilishi na Mkurugenzi Mkuu wa Lazack Organisation.":"Founder and CEO of Lazack Organisation."}</p></article></div></section><section class="section section-navy"><div class="wrap mission-grid"><article><span>${sw?"DHAMIRA":"MISSION"}</span><p>${sw?"Kuendeleza suluhu za kidijitali zinazofanya kazi halisi na kusaidia ukuaji.":"To advance practical digital solutions that support real progress and growth."}</p></article><article><span>${sw?"MAONO":"VISION"}</span><p>${sw?"Kuwa ecosystem ya teknolojia inayotegemeka katika Afrika na zaidi.":"To become a trusted technology ecosystem across Africa and beyond."}</p></article></div></section>`);
  if (page === "/products") {
    const cards = products.map(p => {
      const category = sw ? p.swCategory : p.category;
      const description = sw ? p.swDescription : p.description;
      const action = p.url ? `<a class="button" href="${p.url}" target="_blank" rel="noopener noreferrer">${sw ? "Tembelea" : "Visit product"}<i data-lucide="arrow-up-right"></i></a>` : `<span>${sw ? "Tawi la Lazack Organisation" : "A Lazack Organisation product"}</span>`;
      return `<article class="product-card large"><div class="product-head"><span class="product-symbol">${p.symbol}</span><span>${category}</span></div><h2>${p.name}</h2><p>${description}</p>${action}</article>`;
    }).join("");
    return pageShell(language,page,sw?"BIDHAA":"ECOSYSTEM",sw?"Bidhaa za Lazack Organisation":"Lazack Organisation Products",sw?"Ecosystem ya bidhaa zinazolenga mahitaji ya kidijitali.":"A portfolio of digital products built for practical needs.",`<section class="section"><div class="wrap product-grid">${cards}</div></section>`);
  }
  if (page === "/services") {
    const cards = services.map(s=>`<article class="service-card detailed"><i data-lucide="${s.icon}"></i><h2>${sw?s.swTitle:s.title}</h2><p>${sw?s.swDescription:s.description}</p><ul>${(sw?s.swExamples:s.examples).map(x=>`<li>${x}</li>`).join("")}</ul><a class="text-link" href="${sw?"/sw/contact":"/contact"}">${sw?"Wasiliana":"Contact us"}<i data-lucide="arrow-right"></i></a></article>`).join("");
    return pageShell(language,page,sw?"HUDUMA":"SERVICES",sw?"Huduma za kiufundi zinazoleta matokeo":"Services designed for real outcomes",sw?"Utaalamu uliounganishwa na mahitaji ya biashara.":"Practical expertise aligned with business needs.",`<section class="section"><div class="wrap service-grid">${cards}</div></section>`);
  }
  if (page === "/technology") return pageShell(language,page,"TECHNOLOGY",sw?"Teknolojia yetu":"Our Technology",sw?"Teknolojia za kisasa kwa suluhu salama na zinazoweza kukua.":"Modern technologies for secure, scalable solutions.",`<section class="section"><div class="wrap tech-grid">${["HTML5","CSS3","TypeScript","Node.js","Express.js","Firebase","Firestore","GitHub","REST APIs","Vercel","Render","Cloud technologies"].map(t=>`<article><i data-lucide="cpu"></i><strong>${t}</strong></article>`).join("")}</div></section>`);
  if (page === "/projects") {
    const cards = products.map(p=>`<article class="project-card"><span class="project-number">${p.symbol}</span><div><p>${sw?p.swCategory:p.category}</p><h2>${p.name}</h2><p>${sw?p.swDescription:p.description}</p></div>${p.url?`<a href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="${sw?"Tembelea":"Visit"} ${p.name}"><i data-lucide="arrow-up-right"></i></a>`:""}</article>`).join("");
    return pageShell(language,page,sw?"MIRADI":"PROJECTS",sw?"Miradi na bidhaa":"Selected projects",sw?"Usafiri wa ecosystem ya Lazack Organisation.":"A view of the Lazack Organisation ecosystem.",`<section class="section"><div class="wrap project-list">${cards}</div></section>`);
  }
  if (page === "/why-us") return pageShell(language,page,sw?"KWANINI SISI":"WHY US",sw?"Mbinu inayojiwezesha matokeo":"A practical approach to progress",sw?"Tunachanganya ubunifu, ubora na mahitaji ya mteja.":"We combine innovation, quality and a focus on client needs.",`<section class="section"><div class="wrap value-grid">${(sw?["Ubunifu unaotumika","Mteja katikati","Miundombinu inayoweza kukua","Uundaji unaotegemeka","Suluhu za vitendo"]:["Practical innovation","Customer focus","Scalable infrastructure","Reliable development","Practical solutions"]).map((v,i)=>`<article><span>0${i+1}</span><h2>${v}</h2></article>`).join("")}</div></section>`);
  if (page === "/team") return pageShell(language,page,sw?"TIMU":"TEAM",sw?"Uongozi wa Lazack Organisation":"Leadership",sw?"Uongozi wa kampuni.":"The person leading the organisation.",`<section class="section"><div class="wrap profile-card"><div class="profile-mark">LM</div><div><p class="eyebrow eyebrow-purple">${sw?"MWANZILISHI NA MKURUGENZI MKUU":"FOUNDER & CEO"}</p><h2>Mr. Lazaro Mtaju (Lazack)</h2><p>${sw?"Mwanzilishi na Mkurugenzi Mkuu wa Lazack Organisation.":"Founder and CEO of Lazack Organisation."}</p></div></div></section>`);
  if (page === "/faq") {
    const faqs = sw ? [
      ["Lazack Organisation ni nini?","Ni ecosystem ya teknolojia inayojumuisha ukuzaji wa programu, malipo, mawasiliano na masoko ya kidijitali."],
      ["Ni bidhaa gani zinazoandalia ecosystem?","Lazack Boost, SMSTAPSA, Mtaju Pay, Lazack APK Store na LazackDevs."],
      ["LazackDevs ni nini?","Ni tawi la Lazack Organisation linalojihusisha na ukuzaji wa programu na uhandisi."],
      ["Je, Lazack Organisation inafanya maendeleo ya wavuti?","Ndiyo. Uundaji wa programu ni moja ya huduma zinazotolewa."],
      ["Je, API na miunganisho zinapatikana?","Ndiyo. API Development and Integration ni huduma rasmi."],
      ["Je, malipo ya kidijitali yanapatikana?","Mtaju Pay ni jukwaa la teknolojia ya malipo ndani ya ecosystem."],
      ["Ninawezaje kuwasiliana?","Tumia ukurasa wa mawasiliano au kitufe cha kuanzisha mazungumzo."],
      ["Naweza kupata huduma za uotomatiki?","Ndiyo. Huduma ya uotomatiki na bots inapatikana."]
    ] : [
      ["What is Lazack Organisation?","It is a technology ecosystem covering software development, payments, communications and digital marketing."],
      ["What products are in the ecosystem?","Lazack Boost, SMSTAPSA, Mtaju Pay, Lazack APK Store and LazackDevs."],
      ["What is LazackDevs?","It is the software development and engineering arm of Lazack Organisation."],
      ["Does Lazack Organisation build web applications?","Yes. Software development is one of the organisation's services."],
      ["Are APIs and integrations available?","Yes. API development and integration is an official service."],
      ["Is digital payment technology available?","Mtaju Pay is the payment technology platform within the ecosystem."],
      ["How can I contact the team?","Use the Contact page or any start-a-conversation call to action."],
      ["Are automation and bot services available?","Yes. Automation and bot development is available."]
    ];
    const items = faqs.map(([q,a],i)=>`<details ${i===0?"open":""}><summary>${q}<i data-lucide="plus"></i></summary><p>${a}</p></details>`).join("");
    return pageShell(language,page,"FAQ",sw?"Maswali yanayoulizwa mara kwa mara":"Frequently Asked Questions",sw?"Majibu kuhusu Lazack Organisation na ecosystem yetu.":"Answers about Lazack Organisation and our ecosystem.",`<section class="section"><div class="wrap faq-list">${items}</div></section>`);
  }
  if (page === "/privacy") return pageShell(language,page,sw?"FARAGHA":"PRICACY NOTICE",sw?"Taarifa ya Faragha":"Privacy Notice",sw?"Maelezo yaliyofanywa kwa uwazi kuhusu data kwenye tovuti hii.":"Transparent information about data used on this website.",`<section class="section"><div class="wrap legal-copy"><p>${sw?"Tovuti hii inaweza kukusanya maelezo unayoweka katika fomu ya mawasiliano.":"This website may collect information you enter into the contact form."}</p><p>${sw?"Bado hakuna huduma ya utoaji wa fomu iliyowekwa. Fomu hutathminiwa kwenye kivinjari na haitathibitisha utoaji wa ujumbe hadi mfumo wa utoaji uwe umewezeshwa na kuthibitishwa na mmiliki.":"No message delivery service is currently configured. The form validates in the browser and does not claim success or deliver a message until a delivery service is configured and confirmed by the owner."}</p><p>${sw?"Taarifa hii inahitaji ukaguzi na uthibitisho wa mmiliki wa tovuti.":"This notice requires owner review and approval."}</p></div></section>`);
  if (page === "/contact") return contactPage(language);
  return notFound(language);
}

function contactPage(language: Language): string {
  const sw = language === "sw";
  const body = `<section class="section"><div class="wrap contact-grid"><div><p class="eyebrow eyebrow-purple">${sw?"ANZA MAZUNGUMZO":"CONTACT"}</p><h2>${sw?"Tujulishe kuhusu mradi wako.":"Tell us about your initiative."}</h2><p>${sw?"Jaza fomu ifuatayo. Hakuna ujumbe utakaotumwa hadi huduma ya utoaji iwe imewekwa.":"Complete the form below. No message will be sent until a delivery service is configured."}</p></div><form id="contact-form" novalidate><div class="form-row"><label>${sw?"Jina kamili":"Full name"}<input name="name" autocomplete="name" required /></label><label>${sw?"Barua pepe":"Email"}<input name="email" type="email" autocomplete="email" required /></label></div><div class="form-row"><label>${sw?"Simu":"Phone"}<input name="phone" type="tel" autocomplete="tel" /></label><label>${sw?"Mada":"Subject"}<input name="subject" required /></label></div><label>${sw?"Ujumbe":"Message"}<textarea name="message" rows="6" required></textarea></label><p class="form-status" role="status" aria-live="polite"></p><button class="button" type="submit">${sw?"Tuma ujumbe":"Send message"}<i data-lucide="send"></i></button></form></div></section>`;
  return pageShell(language,"/contact",sw?"WASILIANO":"CONTACT",sw?"Tuwasiliane":"Start a Conversation",sw?"Hebu tujadili suluhu inayofaa kwa lengo lako.":"Let us discuss a solution for your goals.",body);
}

function notFound(language: Language): string {
  const sw = language === "sw";
  return pageShell(language,"/", "404",sw?"Ukurasa haupatikani":"Page not found",sw?"Kiungo kinaweza kubadilishwa au ukurasa haupo.":"The link may have changed or the page may no longer exist.",`<section class="section"><div class="wrap"><a class="button" href="${sw?"/sw/":"/"}">${sw?"Rudi nyumbani":"Return home"}<i data-lucide="house"></i></a></div></section>`);
}

function setSeo(language: Language, page: string): void {
  const sw = language === "sw";
  const names: Record<string,[string,string]> = {
    "/":(sw ? ["Lazack Organisation - Nyumbani","Ecosystem ya suluhu za teknolojia na ubunifu wa kidijitali."] : ["Lazack Organisation | Technology & Digital Innovation","Technology. Innovation. Digital Transformation."]) as [string,string],
    "/about":(sw ? ["Kutuhusu | Lazack Organisation","Jifunze kuhusu Lazack Organisation na uongozi wake."] : ["About | Lazack Organisation","Learn about Lazack Organisation, its founder and leadership."]) as [string,string],
    "/products":["Products | Lazack Organisation","Explore the Lazack Organisation ecosystem."],
    "/services":["Services | Lazack Organisation","Software, APIs, payments, communications and automation services."],
    "/technology":["Technology | Lazack Organisation","Technology, platforms and infrastructure used for digital solutions."],
    "/projects":["Projects | Lazack Organisation","Explore projects across the Lazack Organisation ecosystem."],
    "/why-us":["Why Us | Lazack Organisation","A practical and reliable approach to digital innovation."],
    "/team":["Team | Lazack Organisation","Meet the founder and CEO of Lazack Organisation."],
    "/faq":["FAQ | Lazack Organisation","Answers about the organisation, products and services."],
    "/contact":["Contact | Lazack Organisation","Start a conversation with Lazack Organisation."],
    "/privacy":["Privacy | Lazack Organisation","Privacy notice for the Lazack Organisation website."],
  };
  const current = names[page] ?? names["/"];
  document.title = current[0];
  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  description?.setAttribute("content", current[1]);
  document.documentElement.lang = language;
  const canonicalPath = language === "sw" ? `/sw${page === "/" ? "/" : page}` : page;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  canonical?.setAttribute("href", `https://lazackorganisation.my.id${canonicalPath}`);
}

function render(): void {
  const route = getRoute();
  setSeo(route.language, route.page);
  app.innerHTML = route.page === "/" ? home(route.language) : genericPage(route.language, route.page);

  document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel")) return;
    link.addEventListener("click", event => {
      event.preventDefault();
      navigate(href);
    });
  });
  document.querySelector<HTMLButtonElement>("[data-language]")?.addEventListener("click", event => {
    const language = (event.currentTarget as HTMLElement).dataset.language as Language;
    preserveLanguageSwitch(language);
  });
  document.querySelector(".menu-button")?.addEventListener("click", event => {
    const button = event.currentTarget as HTMLButtonElement;
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    document.querySelector("#main-nav")?.classList.toggle("open", !open);
  });
  const form = document.querySelector<HTMLFormElement>("form#contact-form");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const status = form.querySelector<HTMLElement>(".form-status")!;
    const data = new FormData(form);
    const values = Object.fromEntries(data.entries()) as Record<string, string>;
    const sw = route.language === "sw";
    form.querySelectorAll("input, textarea").forEach(field => field.classList.remove("invalid"));
    if (!values.name?.trim()) { status.textContent = sw?"Tafadhali weka jina kamili.":"Please enter your full name."; form.querySelector<HTMLInputElement>("input[name=name]")?.classList.add("invalid"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || "")) { status.textContent = sw?"Tafadhali weka barua pepe halali.":"Please enter a valid email address."; form.querySelector<HTMLInputElement>("input[name=email]")?.classList.add("invalid"); return; }
    if (!values.subject?.trim()) { status.textContent = sw?"Tafadhali weka mada.":"Please enter a subject."; form.querySelector<HTMLInputElement>("input[name=subject]")?.classList.add("invalid"); return; }
    if (!values.message?.trim()) { status.textContent = sw?"Tafadhali andika ujumbe.":"Please enter a message."; form.querySelector<HTMLTextAreaElement>("textarea")?.classList.add("invalid"); return; }
    status.textContent = sw?"Fomu imethibitishwa. Huduma ya utoaji wa ujumbe bado haijasanidiwa; ujumbe haukutumwa.":"Form validated. Message delivery is not configured; no message was sent.";
  });
  createIcons({ icons });
  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("popstate", render);
document.addEventListener("click", event => {
  const target = event.target as HTMLElement;
  if (!target.closest(".header")) document.querySelector("#main-nav")?.classList.remove("open");
});
render();
