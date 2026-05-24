import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"

const urls = [
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/2010_factory.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/truck-mounted-telescopic-articulated-work-platforms-snake-2112-smart-oil-steel.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/09/power_tower_nano_sp_plus_productpagina.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/08/Genie-GS-1932-Battery-Scissor-Lift-Height-Platforms-www.heightplatforms.ie_.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/genie-gs-2646cf4df683.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/Captur%C4%83-de-ecran-din-2019.02.25-la-12.07.51.png",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/MANXE140W_S_2_web.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2024/01/genie-gs5390rt-dieseldreven-terrenglift-1-1.webp",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/3394_855_855-e1551861747735-1.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/Captur%C4%83-de-ecran-din-2019.02.25-la-13.56.32.png",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/on-wheels-it-12151-iteco.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2020/05/on-wheels-sab-a-102-weiss.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2024/01/GS3390.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/2046_991_general-1.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/GNL0207-1.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/GENIE_GS-2046_748caaba-4cd6-405a-a442-b4d43fc92a74.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2024/01/diesel-genie-gs-3268rt.jpeg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2024/01/genie-gs-4390rt.jpg",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/Captur%C4%83-de-ecran-din-2019.03.06-la-11.52.57.png",
  "https://inchiriere-prb-nacela.ro/wp-content/uploads/2019/02/b_GENIE-Z-45-25-J-DC-CTE-65116-relf6d4933f-1.jpg",
]

const outDir = path.join(process.cwd(), "public", "images", "source")
await mkdir(outDir, { recursive: true })

for (const url of urls) {
  const filename = decodeURIComponent(new URL(url).pathname.split("/").pop() ?? "")
  const outputPath = path.join(outDir, filename)
  const response = await fetch(url)

  if (!response.ok) {
    console.warn(`Skipped ${url}: ${response.status} ${response.statusText}`)
    continue
  }

  const body = Buffer.from(await response.arrayBuffer())
  await writeFile(outputPath, body)
  console.log(`Downloaded ${filename}`)
}
