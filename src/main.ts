import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "./style.css";
import { clips, groupPhoto, members, type Language, type Localized } from "./content";
import { basinEndpoint, publicContact } from "./settings";

type Page = "home" | "ladies" | "watch" | "join" | "book";

const en = {
  skip: "Skip to content",
  navLabel: "Main navigation",
  home: "Home",
  ladies: "Meet the ladies",
  watch: "Watch us dance",
  join: "Join the ladies",
  book: "Enquire about a show",
  menu: "Menu",
  langLabel: "Choose language",
  heroEyebrow: "A dance group in Stavanger, Norway",
  heroTitle: "A little rhythm. A lot of <em>heart.</em>",
  heroText: "We’re Artic Ladies: a group of women dancing salsa, mambo and choreography together, from Monday practice to the stage.",
  heroPhoto: "Group photo coming soon",
  heroPhotoDetail: "A little glimpse of the ladies",
  heroNote: "Made in Stavanger",
  introEyebrow: "Hello, we’re the ladies",
  introTitle: "Good company.<br />Great <em>moves.</em>",
  introText: "We learn the steps, laugh through the wobbles and bring our own kind of sparkle to the stage. There’s always room to grow—and a reason to cheer each other on.",
  meetLink: "Get to know us",
  stripEyebrow: "A little look",
  stripTitle: "The magic is in the <em>movement.</em>",
  stripText: "A few moments from the studio and the stage, just as they happened.",
  stripOne: "Rehearsal clip coming soon",
  stripTwo: "Choreography clip coming soon",
  stripThree: "Performance clip coming soon",
  watchLink: "See us dance",
  splitEyebrow: "Find your way to the dance floor",
  joinCardTitle: "Want to dance with us?",
  joinCardText: "Learn choreography, grow in confidence and find your people along the way.",
  bookCardTitle: "Planning something special?",
  bookCardText: "Let’s talk about bringing a little Artic Ladies energy to your event.",
  ladiesEyebrow: "The people behind the moves",
  ladiesTitle: "Meet the <em>ladies.</em>",
  ladiesIntro: "Different personalities, one shared love of dance. Get to know the women who make Monday nights a little more memorable.",
  portrait: "Portrait coming soon",
  years: "Years dancing",
  style: "Favourite style",
  detail: "A little extra",
  watchEyebrow: "From practice to performance",
  watchTitle: "Watch us <em>dance.</em>",
  watchIntro: "A little window into the routines, rehearsals and performances we love sharing.",
  watchEmptyTitle: "The curtain’s not quite up yet.",
  watchEmptyText: "We’re getting our clips ready. Come back soon for a peek at Artic Ladies in motion.",
  credit: "Choreography",
  joinEyebrow: "There’s a place for you here",
  joinTitle: "Come dance <em>with us.</em>",
  joinIntro: "Love the idea of dancing but feeling a little nervous? You don’t have to arrive feeling stage-ready. We learn together, encourage each other and find our confidence one step at a time.",
  joinAboutTitle: "A little practice. A lot of together.",
  joinAbout: "We learn group choreography with Adria, build friendships and gradually get more comfortable performing in front of an audience. Our student performance group is at intermediate level. Dancers of all levels are welcome to enquire, and we can talk about the right opportunity for you.",
  practiceLabel: "When & where",
  practiceValue: "Usually Mondays, 19:45–21:00",
  practicePlace: "The Stage, Stavanger",
  practiceNote: "Interested in joining? Send us a message about the next opportunity.",
  joinFormTitle: "Tell us a little about you.",
  joinFormIntro: "We’d love to hear what brings you to the dance floor.",
  bookEyebrow: "Let’s make it a moment",
  bookTitle: "Bring the ladies <em>to your event.</em>",
  bookIntro: "Looking for salsa, mambo and group choreography with personality? Tell us about your event and let’s see what we can create together.",
  bookAboutTitle: "A show worth gathering for.",
  bookAbout: "From the first message to the final details, we’ll discuss your event with you. An enquiry isn’t a booking: we’ll confirm availability and arrangements with you afterwards.",
  bookFormTitle: "Tell us about your event.",
  bookFormIntro: "Share what you know so far and we’ll take it from there.",
  name: "Name",
  email: "Email",
  phone: "Phone",
  optional: "optional",
  experience: "Dance experience",
  experienceHint: "Tell us a little about your dance background.",
  date: "Event date",
  venue: "Venue or location",
  eventType: "Event type",
  message: "Message",
  sendJoin: "Send joining enquiry",
  sendBook: "Send show enquiry",
  requiredNote: "All fields are required unless marked optional.",
  formUnavailable: "Enquiries are not available yet. The form service still needs to be configured.",
  sending: "Sending your enquiry…",
  sent: "Your enquiry was accepted for processing. Email delivery is not guaranteed.",
  failed: "Your enquiry could not be sent. Your answers are still here; please try again.",
  privacy: "Your enquiry is processed by Basin and sent to the group by email. Please don’t include sensitive personal information.",
  privacyLink: "Basin privacy policy",
  footerLine: "Salsa, mambo & a little Stavanger sparkle.",
  footerNote: "Made for the love of dancing.",
  contact: "Contact",
};

const no: Record<keyof typeof en, string> = {
  skip: "Hopp til innhold",
  navLabel: "Hovedmeny",
  home: "Hjem",
  ladies: "Møt damene",
  watch: "Se oss danse",
  join: "Bli med",
  book: "Forespør et show",
  menu: "Meny",
  langLabel: "Velg språk",
  heroEyebrow: "En dansegruppe i Stavanger",
  heroTitle: "Litt rytme. Masse <em>hjerte.</em>",
  heroText: "Vi er Artic Ladies: en gruppe damer som danser salsa, mambo og koreografi sammen – fra mandagsøving til scenen.",
  heroPhoto: "Gruppebilde kommer snart",
  heroPhotoDetail: "Et lite glimt av damene",
  heroNote: "Laget i Stavanger",
  introEyebrow: "Hei, vi er damene",
  introTitle: "Godt selskap.<br />Gode <em>moves.</em>",
  introText: "Vi lærer trinnene, ler når det vakler og tar med vår egen glød på scenen. Det er alltid rom for å utvikle seg – og en grunn til å heie på hverandre.",
  meetLink: "Bli kjent med oss",
  stripEyebrow: "En liten smakebit",
  stripTitle: "Magien ligger i <em>bevegelsen.</em>",
  stripText: "Noen øyeblikk fra studioet og scenen, akkurat slik de var.",
  stripOne: "Øvingsklipp kommer snart",
  stripTwo: "Koreografiklipp kommer snart",
  stripThree: "Showklipp kommer snart",
  watchLink: "Se oss danse",
  splitEyebrow: "Finn veien til dansegulvet",
  joinCardTitle: "Vil du danse med oss?",
  joinCardText: "Lær koreografi, bygg selvtillit og finn dine folk på veien.",
  bookCardTitle: "Planlegger du noe spesielt?",
  bookCardText: "La oss snakke om å ta med litt Artic Ladies-energi til arrangementet ditt.",
  ladiesEyebrow: "Damene bak trinnene",
  ladiesTitle: "Møt <em>damene.</em>",
  ladiesIntro: "Ulike personligheter, én felles kjærlighet til dans. Bli kjent med kvinnene som gjør mandagskveldene litt mer minneverdige.",
  portrait: "Portrett kommer snart",
  years: "År med dans",
  style: "Favorittstil",
  detail: "Litt ekstra",
  watchEyebrow: "Fra øving til forestilling",
  watchTitle: "Se oss <em>danse.</em>",
  watchIntro: "Et lite innblikk i koreografiene, øvingene og opptredenene vi liker å dele.",
  watchEmptyTitle: "Teppet har ikke helt gått opp ennå.",
  watchEmptyText: "Vi gjør klippene våre klare. Kom tilbake snart for å se Artic Ladies i bevegelse.",
  credit: "Koreografi",
  joinEyebrow: "Her er det plass til deg",
  joinTitle: "Kom og dans <em>med oss.</em>",
  joinIntro: "Har du lyst til å danse, men kjenner deg litt nervøs? Du trenger ikke å føle deg sceneklar fra første stund. Vi lærer sammen, heier på hverandre og bygger selvtillit ett steg om gangen.",
  joinAboutTitle: "Litt øving. Masse samhold.",
  joinAbout: "Vi lærer gruppekoreografi med Adria, bygger vennskap og blir gradvis tryggere på å opptre foran publikum. Studentoppvisningsgruppen vår er på mellomnivå. Dansere på alle nivåer er velkomne til å ta kontakt, så kan vi snakke om mulighetene.",
  practiceLabel: "Når og hvor",
  practiceValue: "Vanligvis mandager, 19:45–21:00",
  practicePlace: "The Stage, Stavanger",
  practiceNote: "Vil du bli med? Send oss en melding om neste mulighet.",
  joinFormTitle: "Fortell oss litt om deg selv.",
  joinFormIntro: "Vi vil gjerne høre hva som trekker deg mot dansegulvet.",
  bookEyebrow: "La oss skape et øyeblikk",
  bookTitle: "Ta med damene <em>til ditt arrangement.</em>",
  bookIntro: "Ser du etter salsa, mambo og gruppekoreografi med personlighet? Fortell oss om arrangementet ditt, så finner vi ut hva vi kan skape sammen.",
  bookAboutTitle: "Et show det er verdt å samles om.",
  bookAbout: "Fra første melding til de siste detaljene snakker vi sammen om arrangementet ditt. En forespørsel er ikke en booking: vi bekrefter tilgjengelighet og avtaler etterpå.",
  bookFormTitle: "Fortell oss om arrangementet ditt.",
  bookFormIntro: "Del det du vet så langt, så tar vi det derfra.",
  name: "Navn",
  email: "E-post",
  phone: "Telefon",
  optional: "valgfritt",
  experience: "Danseerfaring",
  experienceHint: "Fortell litt om dansebakgrunnen din.",
  date: "Dato for arrangementet",
  venue: "Sted eller lokale",
  eventType: "Type arrangement",
  message: "Melding",
  sendJoin: "Send forespørsel om å bli med",
  sendBook: "Send showforespørsel",
  requiredNote: "Alle felt er obligatoriske med mindre de er merket som valgfrie.",
  formUnavailable: "Det er ikke mulig å sende forespørsler ennå. Skjematjenesten må settes opp først.",
  sending: "Sender forespørselen din …",
  sent: "Forespørselen din er mottatt for behandling. Levering av e-post kan ikke garanteres.",
  failed: "Forespørselen kunne ikke sendes. Svarene dine er fortsatt her; prøv igjen.",
  privacy: "Forespørselen behandles av Basin og sendes til gruppa på e-post. Ikke inkluder sensitive personopplysninger.",
  privacyLink: "Basins personvernerklæring",
  footerLine: "Salsa, mambo og litt Stavanger-glitter.",
  footerNote: "Laget av kjærlighet til dans.",
  contact: "Kontakt",
};

const language: Language = new URLSearchParams(location.search).get("lang") === "no" ? "no" : "en";
const t = language === "no" ? no : en;
const allowedPages: Page[] = ["home", "ladies", "watch", "join", "book"];
const rawPage = document.body.dataset.page;
if (!allowedPages.some((page) => page === rawPage)) throw new Error("Unknown page");
const page = rawPage as Page;
const base = import.meta.env.BASE_URL;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] ?? char);
}

function local(value: Localized): string {
  return escapeHtml(value[language]);
}

function pageUrl(target: Page, lang: Language = language): string {
  const suffix = target === "home" ? "" : `${target}/`;
  return `${base}${suffix}${lang === "no" ? "?lang=no" : ""}`;
}

function button(target: Page, label: string, variant = ""): string {
  return `<a class="button ${variant}" href="${pageUrl(target)}">${label}<span aria-hidden="true">↗</span></a>`;
}

function header(): string {
  const links: Page[] = ["home", "ladies", "watch", "join", "book"];
  return `<a class="skip-link" href="#main">${t.skip}</a>
    <header class="site-header">
      <div class="header-inner">
        <a class="wordmark" href="${pageUrl("home")}" aria-label="Artic Ladies — ${t.home}">artic<span>✳</span>ladies<small>STAVANGER · NORWAY</small></a>
        <nav class="desktop-nav" aria-label="${t.navLabel}">
          ${links.map((item) => `<a href="${pageUrl(item)}"${page === item ? ' aria-current="page"' : ""}>${t[item]}</a>`).join("")}
        </nav>
        <div class="header-actions">
          <div class="language-switch" aria-label="${t.langLabel}">
            <a href="${pageUrl(page, "en")}" lang="en" ${language === "en" ? 'aria-current="true"' : ""}>EN</a>
            <span aria-hidden="true">/</span>
            <a href="${pageUrl(page, "no")}" lang="no" ${language === "no" ? 'aria-current="true"' : ""}>NO</a>
          </div>
          <details class="mobile-menu">
            <summary>${t.menu}<span aria-hidden="true"> ☰</span></summary>
            <nav aria-label="${t.navLabel}">
              ${links.map((item) => `<a href="${pageUrl(item)}"${page === item ? ' aria-current="page"' : ""}>${t[item]}</a>`).join("")}
            </nav>
          </details>
        </div>
      </div>
    </header>`;
}

function footer(): string {
  const email = publicContact.email ? `<a href="mailto:${escapeHtml(publicContact.email)}">${escapeHtml(publicContact.email)}</a>` : "";
  const phone = publicContact.phone ? `<a href="tel:${escapeHtml(publicContact.phone.replace(/[^\d+]/g, ""))}">${escapeHtml(publicContact.phone)}</a>` : "";
  return `<footer class="site-footer"><div class="footer-inner">
    <div><a class="footer-wordmark" href="${pageUrl("home")}">artic<span>✳</span>ladies</a><p>${t.footerLine}</p></div>
    <div class="footer-links"><a href="${pageUrl("ladies")}">${t.ladies}</a><a href="${pageUrl("watch")}">${t.watch}</a><a href="${pageUrl("join")}">${t.join}</a><a href="${pageUrl("book")}">${t.book}</a></div>
    ${email || phone ? `<div class="footer-contact"><strong>${t.contact}</strong>${email}${phone}</div>` : ""}
    <div class="footer-bottom"><span>STAVANGER, NORWAY</span><span>${t.footerNote}</span></div>
  </div></footer>`;
}

function placeholder(label: string, detail = "", modifier = ""): string {
  return `<div class="photo-placeholder ${modifier}"><span class="placeholder-star" aria-hidden="true">✳</span><div><span class="placeholder-label">${label}</span>${detail ? `<span class="placeholder-detail">${detail}</span>` : ""}</div></div>`;
}

function assetUrl(path: string): string {
  return path.startsWith("/") ? `${base}${path.slice(1)}` : path;
}

function video(clip: (typeof clips)[number], className = ""): string {
  return `<video class="${className}" controls preload="none" playsinline poster="${escapeHtml(assetUrl(clip.poster))}" aria-label="${local(clip.title)}"><source src="${escapeHtml(assetUrl(clip.src))}" type="video/mp4" />${clip.captions ? `<track kind="captions" src="${escapeHtml(assetUrl(clip.captions.src))}" srclang="${escapeHtml(clip.captions.language)}" label="${escapeHtml(clip.captions.label)}" />` : ""}</video>`;
}

function home(): string {
  const strip = [t.stripOne, t.stripTwo, t.stripThree].map((label, index) => {
    const clip = clips[index];
    return clip ? video(clip, "film-video") : placeholder(label, "", `film-frame film-${["one", "two", "three"][index]}`);
  }).join("");
  const heroPhoto = groupPhoto
    ? `<img class="hero-photo" src="${escapeHtml(assetUrl(groupPhoto.src))}" alt="${local(groupPhoto.alt)}" />`
    : placeholder(t.heroPhoto, t.heroPhotoDetail, "hero-placeholder");
  return `<section class="hero wrap">
    <div class="hero-copy"><p class="eyebrow"><span class="eyebrow-dot"></span>${t.heroEyebrow}</p>
      <h1>${t.heroTitle}</h1><p class="hero-description">${t.heroText}</p>
      <div class="button-row">${button("book", t.book, "button-dark")}${button("join", t.join, "button-outline")}</div>
      <div class="hero-footnote"><span>✳</span> SALSA &nbsp; / &nbsp; MAMBO &nbsp; / &nbsp; CHOREOGRAPHY</div>
    </div>
    <div class="hero-art">${heroPhoto}<div class="photo-stamp" aria-hidden="true"><span>STAVANGER<br />DANCE CLUB</span><b>✳</b></div><div class="photo-caption"><span>${t.heroNote}</span><span>♥</span></div></div>
  </section>
  <div class="ticker" aria-hidden="true"><span>SALSA</span><b>✳</b><span>MAMBO</span><b>✳</b><span>GOOD COMPANY</span><b>✳</b><span>ARTIC LADIES</span><b>✳</b><span>SALSA</span><b>✳</b><span>MAMBO</span></div>
  <section class="intro-section wrap section-space"><div><p class="eyebrow">${t.introEyebrow}</p><h2>${t.introTitle}</h2></div><div class="intro-side"><p>${t.introText}</p><a class="text-link" href="${pageUrl("ladies")}">${t.meetLink} <span aria-hidden="true">↗</span></a></div></section>
  <section class="movement-section"><div class="wrap section-space">
    <div class="section-heading"><div><p class="eyebrow">${t.stripEyebrow}</p><h2>${t.stripTitle}</h2></div><p>${t.stripText}</p></div>
    <div class="film-strip">${strip}</div>
    <div class="section-end"><a class="text-link" href="${pageUrl("watch")}">${t.watchLink} <span aria-hidden="true">↗</span></a></div>
  </div></section>
  <section class="wrap section-space"><p class="eyebrow">${t.splitEyebrow}</p><div class="path-grid">
    <article class="path-card path-join"><span class="path-icon" aria-hidden="true">✳</span><h2>${t.joinCardTitle}</h2><p>${t.joinCardText}</p>${button("join", t.join, "button-dark")}</article>
    <article class="path-card path-book"><span class="path-icon" aria-hidden="true">♥</span><h2>${t.bookCardTitle}</h2><p>${t.bookCardText}</p>${button("book", t.book, "button-dark")}</article>
  </div></section>`;
}

function pageIntro(eyebrow: string, title: string, intro: string): string {
  return `<section class="page-intro wrap"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${intro}</p></section>`;
}

function ladies(): string {
  return `${pageIntro(t.ladiesEyebrow, t.ladiesTitle, t.ladiesIntro)}
    <section class="wrap ladies-section"><div class="member-grid">${members.map((member, index) => {
      const photo = member.portrait && member.portraitAlt
        ? `<img class="member-photo" src="${escapeHtml(assetUrl(member.portrait))}" alt="${local(member.portraitAlt)}" loading="lazy" />`
        : placeholder(t.portrait, escapeHtml(member.name), `member-placeholder member-color-${index % 4}`);
      const optional = [[t.years, member.yearsDancing], [t.style, member.favouriteStyle], [t.detail, member.playfulDetail]] as const;
      return `<article class="member-card">${photo}<div class="member-heading"><h2>${escapeHtml(member.name)}</h2>${member.role ? `<span>${local(member.role)}</span>` : ""}</div>
        <p>${local(member.bio)}</p>${optional.filter(([, value]) => value).map(([label, value]) => `<p class="member-fact"><strong>${label}:</strong> ${value ? local(value) : ""}</p>`).join("")}</article>`;
    }).join("")}</div></section>
    <section class="page-bottom wrap"><h2>${t.joinCardTitle}</h2>${button("join", t.join, "button-dark")}</section>`;
}

function watch(): string {
  const media = clips.length
    ? `<div class="clip-grid">${clips.map((clip) => `<article class="clip-card">${video(clip)}<h2>${local(clip.title)}</h2><p>${local(clip.description)}</p><p class="clip-credit">${t.credit}: ${local(clip.credit)}</p></article>`).join("")}</div>`
    : `<div class="empty-video">${placeholder(t.stripThree, "", "empty-video-photo")}<div><span class="large-star" aria-hidden="true">✳</span><h2>${t.watchEmptyTitle}</h2><p>${t.watchEmptyText}</p></div></div>`;
  return `${pageIntro(t.watchEyebrow, t.watchTitle, t.watchIntro)}<section class="wrap video-section">${media}</section><section class="page-bottom wrap"><h2>${t.bookCardTitle}</h2>${button("book", t.book, "button-dark")}</section>`;
}

function field(name: string, label: string, type = "text", required = true, hint = ""): string {
  const hintId = hint ? ` aria-describedby="${name}-hint"` : "";
  const input = type === "textarea"
    ? `<textarea id="${name}" name="${name}" rows="5"${required ? " required" : ""}${hintId}></textarea>`
    : `<input id="${name}" name="${name}" type="${type}"${required ? " required" : ""}${hintId} />`;
  return `<div class="field"><label for="${name}">${label}${required ? "" : ` <span>(${t.optional})</span>`}</label>${hint ? `<p class="field-hint" id="${name}-hint">${hint}</p>` : ""}${input}</div>`;
}

function enquiryForm(kind: "join" | "book"): string {
  const configured = /^https:\/\/usebasin\.com\/f\/[a-zA-Z0-9]+\/?$/.test(basinEndpoint);
  return `<div class="form-card"><h2>${kind === "join" ? t.joinFormTitle : t.bookFormTitle}</h2>
    <p>${kind === "join" ? t.joinFormIntro : t.bookFormIntro}</p>
    ${!configured ? `<p class="form-notice" role="status">${t.formUnavailable}</p>` : ""}
    <form id="enquiry-form" novalidate>
      <input type="hidden" name="enquiry_type" value="${kind === "join" ? "Joining" : "Show booking"}" />
      ${field("name", t.name)}${field("email", t.email, "email")}${field("phone", t.phone, "tel", false)}
      ${kind === "join" ? field("dance_experience", t.experience, "textarea", true, t.experienceHint) : `${field("event_date", t.date, "date")}${field("venue", t.venue)}${field("event_type", t.eventType)}`}
      ${field("message", t.message, "textarea")}
      <p class="required-note">${t.requiredNote}</p>
      <p class="privacy-note">${t.privacy} <a href="https://usebasin.com/privacy" target="_blank" rel="noopener noreferrer">${t.privacyLink} ↗</a></p>
      <button class="button button-dark submit-button" type="submit"${!configured ? " disabled" : ""}>${kind === "join" ? t.sendJoin : t.sendBook}<span aria-hidden="true">↗</span></button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form></div>`;
}

function enquiryPage(kind: "join" | "book"): string {
  const isJoin = kind === "join";
  return `${pageIntro(isJoin ? t.joinEyebrow : t.bookEyebrow, isJoin ? t.joinTitle : t.bookTitle, isJoin ? t.joinIntro : t.bookIntro)}
    <section class="wrap enquiry-layout"><div class="enquiry-copy"><span class="large-star" aria-hidden="true">${isJoin ? "✳" : "♥"}</span><h2>${isJoin ? t.joinAboutTitle : t.bookAboutTitle}</h2><p>${isJoin ? t.joinAbout : t.bookAbout}</p>
    ${isJoin ? `<div class="practice-card"><p class="eyebrow">${t.practiceLabel}</p><strong>${t.practiceValue}</strong><span>${t.practicePlace}</span><p>${t.practiceNote}</p></div>` : ""}</div>${enquiryForm(kind)}</section>`;
}

document.documentElement.lang = language;
document.title = `${page === "home" ? "Artic Ladies — Stavanger salsa & mambo" : `${t[page]} — Artic Ladies`}`;
const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("App element not found");
const pages: Record<Page, () => string> = {
  home,
  ladies,
  watch,
  join: () => enquiryPage("join"),
  book: () => enquiryPage("book"),
};
app.innerHTML = `${header()}<main id="main">${pages[page]()}</main>${footer()}`;

const form = document.querySelector<HTMLFormElement>("#enquiry-form");
if (form) {
  const status = form.querySelector<HTMLElement>(".form-status");
  const submit = form.querySelector<HTMLButtonElement>(".submit-button");
  if (!status || !submit) throw new Error("Form status or submit button not found");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity() || submit.disabled) return;
    submit.disabled = true;
    status.textContent = t.sending;
    try {
      const response = await fetch(basinEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Basin returned HTTP ${response.status}`);
      status.textContent = t.sent;
      form.reset();
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      status.textContent = t.failed;
    } finally {
      submit.disabled = false;
    }
  });
}
