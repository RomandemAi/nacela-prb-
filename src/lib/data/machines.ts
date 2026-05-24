import type { Machine, MachineCategory, PriceLine, VerifiedField } from "@/lib/types"
import { indicativePriceNote } from "@/lib/data/site-content"

const sourceUrls = {
  prbList: "https://inchiriere-prb-nacela.ro/inchiriere-nacela-prb-pe-autosasiu/",
  prb18:
    "https://inchiriere-prb-nacela.ro/inchiriere-nacela-prb-isoli-pnt185-pe-autosasiu-iveco-daily/",
  prb21:
    "https://inchiriere-prb-nacela.ro/inchiriere-nacela-prb-oil-steel-2112-smart-autosasiu-nissan-cabstar/",
  foarfeca: "https://inchiriere-prb-nacela.ro/inchiriere-nacela-tip-foarfeca/",
  brat: "https://inchiriere-prb-nacela.ro/inchiriere-nacela-cu-brat-articulat/",
  compactor: "https://inchiriere-prb-nacela.ro/inchiriere-cilindru-compactor-hamm-hd-10-cvv/",
  aeroterma:
    "https://inchiriere-prb-nacela.ro/inchiriere-aeroterma-profesionala-tun-de-caldura-15kw-30kw/",
}

const callToConfirm = {
  availabilityStatus: "call_to_confirm" as const,
  availabilityLabel: "Verifică telefonic",
  availabilityNote: "Disponibilitatea se confirmă telefonic.",
}

function categoryLabel(category: MachineCategory) {
  const labels: Record<MachineCategory, string> = {
    "nacela-prb-autosasiu": "Nacelă PRB pe autoșasiu",
    "nacela-brat-articulat": "Nacelă cu braț articulat",
    "nacela-foarfeca": "Nacelă foarfecă",
    "cilindru-compactor": "Cilindru compactor",
    aeroterma: "Aerotermă profesională",
  }

  return labels[category]
}

function sourceLabel(category: MachineCategory) {
  const labels: Record<MachineCategory, string> = {
    "nacela-prb-autosasiu": "Pagină sursă PRB",
    "nacela-brat-articulat": "Listare sursă braț articulat",
    "nacela-foarfeca": "Listare sursă nacele foarfecă",
    "cilindru-compactor": "Pagină sursă cilindru compactor",
    aeroterma: "Pagină sursă aerotermă",
  }

  return labels[category]
}

function listingMachine({
  slug,
  name,
  category,
  sourceUrl,
  sourceImageUrl = null,
  image = null,
  height,
  width = null,
  summary,
}: {
  slug: string
  name: string
  category: MachineCategory
  sourceUrl: string
  sourceImageUrl?: string | null
  image?: string | null
  height: string | null
  width?: string | null
  summary?: string
}): Machine {
  const specCandidates: Array<VerifiedField | null> = [
    height ? { label: "Înălțime din titlu", value: height } : null,
    width ? { label: "Lățime din titlu", value: width } : null,
  ]
  const specs = specCandidates.filter((field): field is VerifiedField => field !== null)

  return {
    slug,
    name,
    category,
    categoryLabel: categoryLabel(category),
    sourceUrl,
    sourceLabel: sourceLabel(category),
    isVerified: true,
    verifiedFields: width ? ["name", "height", "width"] : ["name", "height"],
    ...callToConfirm,
    image,
    sourceImageUrl,
    imageAlt: `${name} - ${categoryLabel(category)}`,
    summary:
      summary ??
      `Utilaj listat în sursa clientului. Sunt afișate doar valorile confirmate în titlu sau în pagina sursă.`,
    knownHeight: height,
    specs,
    priceLines: [],
    priceNotes: ["Detalii la cerere.", callToConfirm.availabilityNote],
    detail: [],
  }
}

export const machines: Machine[] = [
  {
    slug: "oil-steel-snake-189-smart-18m",
    name: "Oil&Steel Snake 189 Smart pe Nissan Cabstar",
    category: "nacela-prb-autosasiu",
    categoryLabel: categoryLabel("nacela-prb-autosasiu"),
    sourceUrl: sourceUrls.prb18,
    sourceLabel: "Pagină sursă PRB 18m",
    isVerified: true,
    verifiedFields: [
      "workingHeight",
      "platformDimensions",
      "lateralOutreach",
      "rotation",
      "basketLoad",
      "price",
      "includedServices",
      "transport",
    ],
    ...callToConfirm,
    image: "/images/source/2010_factory.jpg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/2010_factory.jpg",
    imageAlt: "Nacelă PRB Oil&Steel Snake 189 Smart pe autoșasiu Nissan Cabstar",
    summary:
      "Nacelă PRB pe autoșasiu pentru lucrări exterioare până la 18 metri, cu braț articulat în Z și rotire hidraulică.",
    knownHeight: "18 m",
    specs: [
      { label: "Înălțime de lucru", value: "18 m" },
      { label: "Dimensiuni platformă", value: "150 x 75 x 110 cm" },
      { label: "Lucru lateral", value: "9 m" },
      { label: "Rotire", value: "360°" },
      { label: "Sarcină coș", value: "120-200 kg / 1-2 persoane" },
    ],
    priceLines: [
      { label: "Tarif orar", value: "120 Lei/oră fără TVA" },
      { label: "Intervenție minimă", value: "4 ore" },
      { label: "Tarif 4 ore", value: "600 Lei / 4h fără TVA" },
      { label: "Tarif 8 ore", value: "960 Lei / 8h fără TVA" },
    ],
    priceNotes: [
      "Include șofer, operator, combustibil și deplasare în limita a 15 km București.",
      "În afara Bucureștiului: 3 Lei/km + TVA.",
      indicativePriceNote,
    ],
    detail: [
      "Potrivită pentru construcții, domeniul industrial, acces la stâlpi, reparații acoperișuri, montaj reclame, montaj paratrăsnet, toaletare copaci și curățare suprafețe vitrate.",
      "Sistemul de rotire hidraulic permite acces în zone variate, cu control asupra mișcării.",
    ],
  },
  {
    slug: "oil-steel-2112-smart-21m",
    name: "Oil & Steel 2112 Smart pe Nissan Cabstar",
    category: "nacela-prb-autosasiu",
    categoryLabel: categoryLabel("nacela-prb-autosasiu"),
    sourceUrl: sourceUrls.prb21,
    sourceLabel: "Pagină sursă PRB 21m",
    isVerified: true,
    verifiedFields: [
      "workingHeight",
      "platformDimensions",
      "lateralOutreach",
      "rotation",
      "basketLoad",
      "price",
      "includedServices",
      "transport",
    ],
    ...callToConfirm,
    image: "/images/source/truck-mounted-telescopic-articulated-work-platforms-snake-2112-smart-oil-steel.jpg",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/truck-mounted-telescopic-articulated-work-platforms-snake-2112-smart-oil-steel.jpg",
    imageAlt: "Nacelă PRB Oil & Steel 2112 Smart pe autoșasiu Nissan Cabstar",
    summary:
      "Nacelă PRB pe autoșasiu pentru lucrări exterioare până la 21 metri, cu braț articulat în Z și lucru lateral de 12 m.",
    knownHeight: "21 m",
    specs: [
      { label: "Înălțime de lucru", value: "21 m" },
      { label: "Dimensiuni platformă", value: "140 x 700 x 110 cm" },
      { label: "Lucru lateral", value: "12 m" },
      { label: "Rotire", value: "360°" },
      { label: "Sarcină coș", value: "120-200 kg / 1-2 persoane" },
    ],
    priceLines: [
      { label: "Intervenție minimă", value: "4 ore" },
      { label: "Tarif 4 ore", value: "750 Lei / 4h fără TVA" },
      { label: "Tarif 8 ore", value: "1500 Lei / 8h fără TVA" },
    ],
    priceNotes: [
      "Include șofer, operator, combustibil și deplasare în limita a 15 km București.",
      "În afara Bucureștiului: 3 Lei/km + TVA.",
      indicativePriceNote,
    ],
    detail: [
      "Potrivită pentru construcții, domeniul industrial, acces la stâlpi, reparații acoperișuri, montaj reclame, montaj paratrăsnet, toaletare copaci și curățare suprafețe vitrate.",
      "Platforma este descrisă în sursă ca stabilă, cu acces facil la lucrări aflate la înălțime.",
    ],
  },
  listingMachine({
    slug: "power-tower-nano-sp-4-5m",
    name: "Power Tower Nano SP",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/power_tower_nano_sp_plus_productpagina.jpg",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/09/power_tower_nano_sp_plus_productpagina.jpg",
    height: "4.5 m",
    width: "73 cm",
    summary: "Listată în sursa clientului ca nacelă electrică de 4.5 m, 73 cm lățime.",
  }),
  listingMachine({
    slug: "genie-gs-1932-7-8m",
    name: "Genie GS-1932",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/Genie-GS-1932-Battery-Scissor-Lift-Height-Platforms-www.heightplatforms.ie_.jpg",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/08/Genie-GS-1932-Battery-Scissor-Lift-Height-Platforms-www.heightplatforms.ie_.jpg",
    height: "7.8 m",
    width: "81 cm",
    summary: "Listată în sursa clientului ca nacelă electrică de 7.8 m, 81 cm lățime.",
  }),
  listingMachine({
    slug: "genie-gs-2646-10m",
    name: "Genie GS-2646",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/genie-gs-2646cf4df683.jpg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/genie-gs-2646cf4df683.jpg",
    height: "10 m",
  }),
  listingMachine({
    slug: "skyjack-sj-3226-10m",
    name: "SkyJack SJ-3226",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/Captură-de-ecran-din-2019.02.25-la-12.07.51.png",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/Captur%C4%83-de-ecran-din-2019.02.25-la-12.07.51.png",
    height: "10 m",
    width: "81 cm",
  }),
  listingMachine({
    slug: "mantall-xe160w-16m",
    name: "Mantall XE160W",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    height: "16 m",
  }),
  listingMachine({
    slug: "genie-gs-5390-diesel-18m",
    name: "Genie GS-5390 diesel",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/genie-gs5390rt-dieseldreven-terrenglift-1-1.webp",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2024/01/genie-gs5390rt-dieseldreven-terrenglift-1-1.webp",
    height: "18 m",
  }),
  listingMachine({
    slug: "genie-gs-2032-8m",
    name: "Genie GS-2032",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/3394_855_855-e1551861747735-1.jpg",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/3394_855_855-e1551861747735-1.jpg",
    height: "8 m",
    width: "81 cm",
  }),
  listingMachine({
    slug: "skyjack-sj-4626-10m",
    name: "SkyJack SJ-4626",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/Captură-de-ecran-din-2019.02.25-la-13.56.32.png",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/Captur%C4%83-de-ecran-din-2019.02.25-la-13.56.32.png",
    height: "10 m",
  }),
  listingMachine({
    slug: "iteco-it-12151-14m",
    name: "Iteco IT 12151",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/on-wheels-it-12151-iteco.jpg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/on-wheels-it-12151-iteco.jpg",
    height: "14 m",
  }),
  listingMachine({
    slug: "weiss-sab-b-137-14m",
    name: "Weiss SAB B-137",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/on-wheels-sab-a-102-weiss.jpg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2020/05/on-wheels-sab-a-102-weiss.jpg",
    height: "14 m",
  }),
  listingMachine({
    slug: "genie-gs-3390-diesel-12m",
    name: "Genie GS-3390 diesel",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/GS3390.jpg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2024/01/GS3390.jpg",
    height: "12 m",
  }),
  listingMachine({
    slug: "genie-gs-2046-8m",
    name: "Genie GS-2046",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/2046_991_general-1.jpg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/2046_991_general-1.jpg",
    height: "8 m",
  }),
  listingMachine({
    slug: "genie-gs-2632-10m",
    name: "Genie GS-2632",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/GNL0207-1.jpg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/GNL0207-1.jpg",
    height: "10 m",
    width: "81 cm",
  }),
  listingMachine({
    slug: "genie-gs-3246-12m",
    name: "Genie GS-3246",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/GENIE_GS-2046_748caaba-4cd6-405a-a442-b4d43fc92a74.jpg",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/GENIE_GS-2046_748caaba-4cd6-405a-a442-b4d43fc92a74.jpg",
    height: "12 m",
  }),
  listingMachine({
    slug: "mantall-xe140w-14m",
    name: "Mantall XE140W",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/MANXE140W_S_2_web.jpg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/MANXE140W_S_2_web.jpg",
    height: "14 m",
  }),
  listingMachine({
    slug: "genie-gs-3268rt-diesel-12m",
    name: "Genie GS-3268RT diesel",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/diesel-genie-gs-3268rt.jpeg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2024/01/diesel-genie-gs-3268rt.jpeg",
    height: "12 m",
  }),
  listingMachine({
    slug: "genie-gs-4390rt-15m",
    name: "Genie GS-4390RT",
    category: "nacela-foarfeca",
    sourceUrl: sourceUrls.foarfeca,
    image: "/images/source/genie-gs-4390rt.jpg",
    sourceImageUrl: "https://inchiriere-prb-nacela.ro/wp-content/uploads/2024/01/genie-gs-4390rt.jpg",
    height: "15 m",
  }),
  listingMachine({
    slug: "haulotte-ha12-px-12m",
    name: "Haulotte HA12 PX",
    category: "nacela-brat-articulat",
    sourceUrl: sourceUrls.brat,
    image: "/images/source/Captură-de-ecran-din-2019.03.06-la-11.52.57.png",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/Captur%C4%83-de-ecran-din-2019.03.06-la-11.52.57.png",
    height: "12 m",
  }),
  listingMachine({
    slug: "genie-z-45-25-16m",
    name: "Genie Z-45/25",
    category: "nacela-brat-articulat",
    sourceUrl: sourceUrls.brat,
    image: "/images/source/b_GENIE-Z-45-25-J-DC-CTE-65116-relf6d4933f-1.jpg",
    sourceImageUrl:
      "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/b_GENIE-Z-45-25-J-DC-CTE-65116-relf6d4933f-1.jpg",
    height: "16 m",
  }),
  listingMachine({
    slug: "genie-s-125-40m",
    name: "Genie S-125",
    category: "nacela-brat-articulat",
    sourceUrl: sourceUrls.brat,
    height: "40 m",
  }),
  listingMachine({
    slug: "haulotte-h16-tpx-16m",
    name: "Haulotte H16 TPX",
    category: "nacela-brat-articulat",
    sourceUrl: sourceUrls.brat,
    height: "16 m",
  }),
  listingMachine({
    slug: "genie-s-85-28m",
    name: "Genie S-85",
    category: "nacela-brat-articulat",
    sourceUrl: sourceUrls.brat,
    height: "28 m",
  }),
  listingMachine({
    slug: "genie-z-45-25j-dc-16m",
    name: "Genie Z-45/25J DC",
    category: "nacela-brat-articulat",
    sourceUrl: sourceUrls.brat,
    height: "16 m",
  }),
  listingMachine({
    slug: "haulotte-ha16-px-16m",
    name: "Haulotte HA16 PX",
    category: "nacela-brat-articulat",
    sourceUrl: sourceUrls.brat,
    height: "16 m",
  }),
  {
    slug: "hamm-hd-10-cvv",
    name: "HAMM HD 10 CVV",
    category: "cilindru-compactor",
    categoryLabel: categoryLabel("cilindru-compactor"),
    sourceUrl: sourceUrls.compactor,
    sourceLabel: "Pagină sursă cilindru compactor",
    isVerified: true,
    verifiedFields: ["fuel", "baseWeight", "operatingWeight", "workingWidth", "transportDimensions", "price"],
    ...callToConfirm,
    image: null,
    sourceImageUrl: null,
    imageAlt: "Cilindru compactor HAMM HD 10 CVV",
    summary:
      "Cilindru compactor diesel pentru compactarea și nivelarea solului, pietrișului, balastului, nisipului sau asfaltului.",
    knownHeight: null,
    specs: [
      { label: "Sursă energie", value: "diesel" },
      { label: "Greutate de bază", value: "1670 kg" },
      { label: "Greutate de operare", value: "1950 kg" },
      { label: "Lățime de lucru", value: "100 cm" },
      { label: "Dimensiuni transport", value: "2.26 x 1.06 x 2.21 m" },
    ],
    priceLines: [
      { label: "1 zi", value: "550 Lei/zi fără TVA" },
      { label: "2 zile", value: "500 Lei/zi fără TVA" },
      { label: "3 zile", value: "450 Lei/zi fără TVA" },
    ],
    priceNotes: [
      "Fără operator, fără carburant.",
      "Transport estimat la 600-700 Lei tur-retur pentru București.",
      indicativePriceNote,
    ],
    detail: [
      "Utilaj descris în sursă pentru drumuri, platforme, benzi de aeroport și lucrări unde sarcina de lucru pe unitate de suprafață este semnificativă.",
    ],
  },
  {
    slug: "aeroterma-electrica-15kw",
    name: "Aerotermă electrică 15kW",
    category: "aeroterma",
    categoryLabel: categoryLabel("aeroterma"),
    sourceUrl: sourceUrls.aeroterma,
    sourceLabel: "Pagină sursă aerotermă 15kW",
    isVerified: true,
    verifiedFields: ["power", "heatOutput", "thermostat", "weight", "dimensions", "price"],
    ...callToConfirm,
    image: null,
    sourceImageUrl: null,
    imageAlt: "Aerotermă electrică 15kW pentru spații mari",
    summary: "Aerotermă electrică pentru încălzirea spațiilor mari, listată în sursa clientului.",
    knownHeight: null,
    specs: [
      { label: "Putere maximă", value: "15.000 W" },
      { label: "Trepte de putere", value: "95 W / 5000 W / 10000 W / 15000 W" },
      { label: "Putere calorică", value: "12909 Kcal/oră" },
      { label: "Termostat", value: "0-40°C" },
      { label: "Greutate", value: "22 kg" },
      { label: "Dimensiuni", value: "635 x 395 x 527 mm" },
    ],
    priceLines: [
      { label: "Perioade scurte", value: "de la 12 Euro + TVA/zi" },
      { label: "Săptămână", value: "77 Euro + TVA" },
      { label: "Lună", value: "300 Euro + TVA" },
    ],
    priceNotes: [
      "Prețul se stabilește în funcție de aplicație, durata închirierii și locație, pe bază de cerere de ofertă.",
      "Transportul cade în sarcina beneficiarului sau poate fi efectuat de echipă.",
      indicativePriceNote,
    ],
    detail: ["Utilizări menționate în sursă: hale industriale, depozite, garaje și showroom-uri."],
  },
  {
    slug: "aeroterma-diesel-30kw",
    name: "Aerotermă diesel 30kW",
    category: "aeroterma",
    categoryLabel: categoryLabel("aeroterma"),
    sourceUrl: sourceUrls.aeroterma,
    sourceLabel: "Pagină sursă aerotermă 30kW",
    isVerified: true,
    verifiedFields: ["power", "heatOutput", "airFlow", "thermostat", "weight", "dimensions", "price"],
    ...callToConfirm,
    image: null,
    sourceImageUrl: null,
    imageAlt: "Aerotermă diesel 30kW pentru spații mari",
    summary: "Aerotermă diesel pentru încălzirea spațiilor mari, listată în sursa clientului.",
    knownHeight: null,
    specs: [
      { label: "Putere încălzire", value: "30.000 W" },
      { label: "Putere calorică", value: "25800 Kcal" },
      { label: "Debit aer", value: "750 mc/h" },
      { label: "Termostat", value: "integrat" },
      { label: "Greutate", value: "17,5 kg" },
      { label: "Dimensiuni", value: "830 x 390 x 560 mm" },
    ],
    priceLines: [
      { label: "Perioade scurte", value: "de la 15 Euro + TVA/zi" },
      { label: "Săptămână", value: "84 Euro + TVA" },
      { label: "Lună", value: "335 Euro + TVA" },
    ],
    priceNotes: [
      "Prețul se stabilește în funcție de aplicație, durata închirierii și locație, pe bază de cerere de ofertă.",
      "Transportul cade în sarcina beneficiarului sau poate fi efectuat de echipă.",
      indicativePriceNote,
    ],
    detail: ["Utilizări menționate în sursă: hale industriale, depozite, garaje și showroom-uri."],
  },
]

export const sourceBackedMachines = machines

export function getFeaturedMachines() {
  return machines.filter((machine) =>
    ["oil-steel-2112-smart-21m", "oil-steel-snake-189-smart-18m", "genie-gs-1932-7-8m"].includes(machine.slug)
  )
}

export function getMachinesByCategory(category: MachineCategory) {
  return machines.filter((machine) => machine.category === category)
}

export function getMachineBySlug(slug: string) {
  return machines.find((machine) => machine.slug === slug)
}

export function getVerifiedPriceLines(machine: Machine): PriceLine[] {
  return machine.priceLines
}
