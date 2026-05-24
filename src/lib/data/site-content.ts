import type { ContactInfo, NavItem, PriceSection, ServicePage, TrustClaim } from "@/lib/types"

export const sourceSite = "https://inchiriere-prb-nacela.ro/"

export const contactInfo: ContactInfo = {
  phone: "0727325263",
  phoneDisplay: "0727 325 263",
  whatsappNumber: "40727325263",
  email: "contact@inchiriere-prb-nacela.ro",
  address: "str. Grigore Ionescu nr 71, Sector 2, București",
  sourceUrl: "https://inchiriere-prb-nacela.ro/contact-inchiriere-prb-nacela/",
}

export const navItems: NavItem[] = [
  { href: "/", label: "Acasă" },
  { href: "/flota", label: "Flotă" },
  { href: "/tipuri-de-nacele", label: "Servicii" },
  { href: "/preturi", label: "Prețuri" },
  { href: "/despre-noi", label: "Despre noi" },
  { href: "/contact", label: "Contact" },
  { href: "/oferta", label: "Cere ofertă", cta: true },
]

export const servicePages: ServicePage[] = [
  {
    slug: "nacela-prb-autosasiu",
    title: "Nacele PRB pe autoșasiu",
    shortTitle: "PRB pe autoșasiu",
    href: "/servicii/nacela-prb-autosasiu",
    sourceUrl: "https://inchiriere-prb-nacela.ro/inchiriere-nacela-prb-pe-autosasiu/",
    sourceLabel: "Sursă: nacelă PRB pe autoșasiu",
    description:
      "Soluții pentru lucrări exterioare la înălțime, cu operator, șofer și deplasare incluse conform paginilor sursă pentru modelele PRB.",
    image: "/images/source/truck-mounted-telescopic-articulated-work-platforms-snake-2112-smart-oil-steel.jpg",
    imageAlt: "Nacelă PRB Oil & Steel pe autoșasiu Nissan Cabstar",
    bullets: ["Lucrări exterioare", "Acces lateral", "Utilaje PRB autorizate CNCIR/ISCIR"],
  },
  {
    slug: "nacela-brat-articulat",
    title: "Nacele cu braț articulat",
    shortTitle: "Braț articulat",
    href: "/servicii/nacela-brat-articulat",
    sourceUrl: "https://inchiriere-prb-nacela.ro/inchiriere-nacela-cu-brat-articulat/",
    sourceLabel: "Sursă: nacele cu braț articulat",
    description:
      "Nacele diesel sau electrice pentru acces peste obstacole, fațade, mentenanță și lucrări industriale.",
    image: "/images/source/b_GENIE-Z-45-25-J-DC-CTE-65116-relf6d4933f-1.jpg",
    imageAlt: "Nacelă Genie cu braț articulat",
    bullets: ["Acces peste obstacole", "Modele electrice și diesel", "Detalii tehnice la cerere"],
  },
  {
    slug: "nacela-foarfeca",
    title: "Nacele foarfecă",
    shortTitle: "Foarfecă",
    href: "/servicii/nacela-foarfeca",
    sourceUrl: "https://inchiriere-prb-nacela.ro/inchiriere-nacela-tip-foarfeca/",
    sourceLabel: "Sursă: nacele tip foarfecă",
    description:
      "Platforme verticale electrice și diesel, listate pe sursa clientului pentru lucrări interioare și exterioare.",
    image: "/images/source/Genie-GS-1932-Battery-Scissor-Lift-Height-Platforms-www.heightplatforms.ie_.jpg",
    imageAlt: "Nacelă electrică foarfecă Genie GS-1932",
    bullets: ["Acces vertical", "Modele compacte", "Înălțimi listate din sursă"],
  },
  {
    slug: "cilindru-compactor",
    title: "Cilindru compactor HAMM HD 10 CVV",
    shortTitle: "Cilindru compactor",
    href: "/servicii/cilindru-compactor",
    sourceUrl: "https://inchiriere-prb-nacela.ro/inchiriere-cilindru-compactor-hamm-hd-10-cvv/",
    sourceLabel: "Sursă: cilindru compactor",
    description:
      "Utilaj diesel pentru compactarea și nivelarea solului, pietrișului, balastului, nisipului sau asfaltului.",
    image: null,
    imageAlt: "Cilindru compactor HAMM HD 10 CVV",
    bullets: ["Diesel", "Lățime de lucru 100 cm", "Fără operator și fără carburant"],
  },
  {
    slug: "aeroterma",
    title: "Aerotermă profesională 15kW/30kW",
    shortTitle: "Aerotermă",
    href: "/servicii/aeroterma",
    sourceUrl: "https://inchiriere-prb-nacela.ro/inchiriere-aeroterma-profesionala-tun-de-caldura-15kw-30kw/",
    sourceLabel: "Sursă: aerotermă profesională",
    description:
      "Tunuri de căldură pentru încălzirea halelor, depozitelor, garajelor și showroom-urilor.",
    image: null,
    imageAlt: "Aerotermă profesională pentru spații mari",
    bullets: ["15kW electric", "30kW diesel", "Transport la cerere"],
  },
]

export const homepageServices = servicePages.slice(0, 3)

export const rentalSteps = [
  {
    title: "Spui ce lucrare ai",
    description: "Locație, dată, înălțime, interior/exterior, durată și eventuale obstacole.",
  },
  {
    title: "Confirmăm utilajul telefonic",
    description: "Disponibilitatea și configurația se confirmă prin telefon sau WhatsApp.",
  },
  {
    title: "Primești oferta finală",
    description: "Oferta depinde de utilaj, durată, aplicație, locație și disponibilitate.",
  },
]

export const trustClaims: TrustClaim[] = [
  {
    title: "Seriozitate",
    description: "Sursa clientului poziționează colaborarea în jurul lucrărilor tratate cu maximă seriozitate.",
    sourceUrl: "https://inchiriere-prb-nacela.ro/tipuri-de-nacele/",
  },
  {
    title: "Profesionalism",
    description: "Personalul calificat și cu experiență este menționat ca sprijin pentru lucrări la înălțime.",
    sourceUrl: "https://inchiriere-prb-nacela.ro/despre-inchirieri-prb-nacela/",
  },
  {
    title: "Siguranță",
    description: "Utilajele sunt prezentate ca respectând normele de protecție pentru lucrări la înălțime.",
    sourceUrl: "https://inchiriere-prb-nacela.ro/despre-inchirieri-prb-nacela/",
  },
  {
    title: "PRB autorizate CNCIR/ISCIR",
    description: "Folosim această afirmație doar pentru echipamentele PRB, conform direcției și conținutului sursă.",
    sourceUrl: "https://inchiriere-prb-nacela.ro/inchiriere-nacela-prb-pe-autosasiu/",
  },
]

export const workTypes = [
  "construcții",
  "domeniul industrial",
  "acces la stâlpi",
  "reparații acoperișuri",
  "montaj reclame",
  "montaj paratrăsnet",
  "toaletare copaci",
  "curățare suprafețe vitrate",
  "iluminat stradal",
  "montaj instalații de Crăciun",
]

export const serviceAreas = ["București", "Ilfov"]

export const pricingSections: PriceSection[] = [
  {
    title: "Preț închiriere nacelă PRB",
    sourceUrl: "https://inchiriere-prb-nacela.ro/pret-inchiriere-prb-nacela/",
    sourceLabel: "Sursă preț PRB",
    lines: [
      { label: "Intervenție minimă", value: "4 ore (750 Lei + TVA)" },
      { label: "1 zi", value: "8 ore (1500 Lei + TVA)" },
      { label: "Oră suplimentară", value: "200 Lei + TVA" },
      { label: "Deplasare externă", value: "3 Lei + TVA/km" },
    ],
    notes: [
      "Carburant inclus.",
      "Deservent inclus pe toată durata lucrărilor.",
      "Deplasare gratuită pe raza Municipiului București și a județului Ilfov până la limita Șoselei de Centură.",
    ],
  },
  {
    title: "Preț închiriere nacelă autopropulsată",
    sourceUrl: "https://inchiriere-prb-nacela.ro/pret-inchiriere-prb-nacela/",
    sourceLabel: "Sursă preț nacelă autopropulsată",
    lines: [
      { label: "Perioade scurte", value: "începând de la 100 Euro + TVA/zi" },
      { label: "Perioade lungi", value: "până la 35 Euro + TVA/zi" },
      { label: "Transport București/Ilfov", value: "de la 100 Euro + TVA/sens" },
    ],
    notes: ["Transportul utilajului cade în sarcina beneficiarului."],
  },
  {
    title: "Preț închiriere nacelă foarfecă",
    sourceUrl: "https://inchiriere-prb-nacela.ro/pret-inchiriere-prb-nacela/",
    sourceLabel: "Sursă preț nacelă foarfecă",
    lines: [
      { label: "Perioade scurte", value: "începând de la 55 Euro + TVA/zi" },
      { label: "Perioade lungi", value: "până la 17 Euro + TVA/zi" },
      { label: "Transport București/Ilfov", value: "de la 45 Euro + TVA/sens" },
    ],
    notes: ["Transportul utilajului cade în sarcina beneficiarului."],
  },
]

export const indicativePriceNote =
  "Preț orientativ. Oferta finală depinde de durată, locație, aplicație și disponibilitate."

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug)
}
