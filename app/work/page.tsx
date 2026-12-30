import type { CSSProperties, ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"

const blob = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/"

// ratio: width / height of the crop, width: size of the piece
// href is left out for works that have no detail page yet
const works: { name: string; ratio: number; width: string; offset: string; image: string; href?: string; rainbow?: boolean; crop?: { x: number; y: number; w: number; h: number; sourceW: number; sourceH: number }; dissolveTo?: string; titleCard?: string; wide?: boolean; original?: boolean; swapTo?: string; swapSec?: number }[] = [
  { name: "ANGEL BITE", href: "/work/angel-bite", ratio: 2.4, width: "w-[66vw] md:w-[390px]", offset: "ml-1", image: "https://res.cloudinary.com/dibngz05a/image/upload/v1798618877/ANGEL_BITE_sub_gnnj9k.gif", wide: true },
  { name: "story", href: "/work/story", ratio: 3.02, width: "w-[64vw] md:w-[380px]", offset: "ml-1", image: "/story_sub_1.png", rainbow: true },
  { name: "fake doc", href: "/work/fake-doc", ratio: 2576 / 821, width: "w-[88vw] md:w-[600px]", offset: "ml-0", image: "https://res.cloudinary.com/dibngz05a/image/upload/v1798612968/fakedoc_sub_1_x1ss78.png", dissolveTo: "https://res.cloudinary.com/dibngz05a/image/upload/v1798612966/fakedoc_sub_2_wp4ywr.png", titleCard: "https://res.cloudinary.com/dibngz05a/image/upload/v1798613371/fakedoc_sub_3_bfuir1.png" },
  { name: "서울서울서울", href: "/work/seoul", ratio: 2, width: "w-[54vw] md:w-[320px]", offset: "ml-2", image: "https://res.cloudinary.com/dibngz05a/image/upload/v1798608840/seoul_sub_vxaxgf.gif" },
  { name: "제품 3", ratio: 2.8, width: "w-[90vw] md:w-[570px]", offset: "ml-0", href: "/product/3", image: blob + "%E1%84%8C%E1%85%A6%E1%84%91%E1%85%AE%E1%86%B73-DhxuGLrnyth8jqURExK7fwCujewz8U.jpg" },
  { name: "제품 4", ratio: 2.2, width: "w-[51vw] md:w-[300px]", offset: "ml-0", href: "/product/4", image: blob + "%E1%84%8C%E1%85%A6%E1%84%91%E1%85%AE%E1%86%B74-nhoSXU7cPQ93Hg96wLr6qoNN15KpoD.png" },
  { name: "제품 5", ratio: 1.7, width: "w-[42vw] md:w-[240px]", offset: "ml-0", href: "/product/5", image: blob + "%E1%84%8C%E1%85%A6%E1%84%91%E1%85%AE%E1%86%B75-2l6SXg8XE4hb3kVhHFPEitMDHVxXqO.jpg" },
  { name: "rose knife(we)", href: "/work/rose-knife", ratio: 1.75, width: "w-[54vw] md:w-[320px]", offset: "ml-0", image: "/rose-knife-we-sub.png", swapTo: "https://res.cloudinary.com/dibngz05a/image/upload/v1798626040/rose_knife_sub_2_d0vvfs.png", swapSec: 4 },
  { name: "candycode", href: "/work/candycode", ratio: 3.04, width: "w-[66vw] md:w-[390px]", offset: "ml-0", image: "/candycode_sub.png", crop: { x: 556, y: 420, w: 544, h: 198, sourceW: 2466, sourceH: 812 } },
  { name: "Wow Malkovich", ratio: 2.5, width: "w-[90vw] md:w-[720px]", offset: "ml-2", href: "/product/1", image: "/01-sub.jpg", swapTo: "https://res.cloudinary.com/dibngz05a/image/upload/v1798624509/wow_malkovich_sub_2_k3lb5h.jpg" },
  { name: "제품 2", ratio: 2, width: "w-[60vw] md:w-[350px]", offset: "ml-2", href: "/product/2", image: "https://res.cloudinary.com/dibngz05a/image/upload/v1798622285/%E1%84%82%E1%85%A1%E1%86%B7%E1%84%80%E1%85%B3%E1%86%A8_sub_ft8enb.png", original: true },
  { name: "goodbye", href: "/work/goodbye", ratio: 2.4, width: "w-[64vw] md:w-[380px]", offset: "ml-2", image: "https://res.cloudinary.com/dibngz05a/image/upload/v1798619820/goodbye_sub_hkkxbr.gif", original: true },
  { name: "vanishing past", href: "/work/vanishing-past", ratio: 2, width: "w-[88vw] md:w-[768px]", offset: "ml-0", image: "https://res.cloudinary.com/dibngz05a/image/upload/v1798617359/vanishing_past_sub_e8rf1b.gif" },
  { name: "santa", href: "/work/santa", ratio: 2, width: "w-[64vw] md:w-[380px]", offset: "ml-2", image: "https://res.cloudinary.com/dibngz05a/image/upload/v1798615932/santa_sub_yuo83e.gif" },
  { name: "play", href: "/work/play", ratio: 2.4, width: "w-[68vw] md:w-[400px]", offset: "ml-0", image: "https://res.cloudinary.com/dibngz05a/image/upload/v1798619447/play_sub_k2a4gq.png", original: true },
  { name: "walk", href: "/work/walk", ratio: 934 / 530, width: "w-[88vw] md:w-[560px]", offset: "ml-0", image: "https://res.cloudinary.com/dibngz05a/image/upload/v1798628275/walk_sub_v9dlnp.gif", original: true },
]

// story: a rainbow wipes in diagonally, covers the image, shimmers, then melts back to the original
const rainbowCss = `
@keyframes rainbow-wipe {
  0%, 35% { clip-path: polygon(0 0, 0 0, -40% 100%, -40% 100%); opacity: 1; }
  48%, 80% { clip-path: polygon(0 0, 140% 0, 100% 100%, -40% 100%); opacity: 1; }
  96% { clip-path: polygon(0 0, 140% 0, 100% 100%, -40% 100%); opacity: 0; }
  100% { clip-path: polygon(0 0, 0 0, -40% 100%, -40% 100%); opacity: 0; }
}
@keyframes rainbow-shimmer {
  from { background-position: 0% 50%; }
  to { background-position: 100% 50%; }
}
/* fake doc, 6.5s loop: picture 1 (1.5s) > dissolve (1s) > picture 2 (1.5s) > cut to title (2.5s) > cut back */
@keyframes cross-dissolve {
  0%, 23.07% { opacity: 0; }
  38.46%, 100% { opacity: 1; }
}
@keyframes title-cut {
  0%, 61.53% { opacity: 0; }
  61.54%, 100% { opacity: 1; }
}
.dissolve { animation: cross-dissolve 6.5s linear infinite; }
.title-cut { animation: title-cut 6.5s linear infinite; }
/* two pictures taking turns, hard cut every 1.2s */
@keyframes swap-cut {
  0%, 49.99% { opacity: 0; }
  50%, 100% { opacity: 1; }
}
.swap { animation: swap-cut 2.4s linear infinite; }
.rainbow {
  background: linear-gradient(115deg, #ff3b3b, #ff9f1c, #ffe600, #2ee66b, #00c2ff, #4b5bff, #b14bff, #ff3b9d, #ff3b3b, #ff9f1c, #ffe600, #2ee66b, #00c2ff);
  background-size: 300% 100%;
  animation: rainbow-wipe 6s ease-in-out infinite, rainbow-shimmer 1.8s ease-in-out infinite alternate;
}
`

export default function WorkPage() {
  return (
    <div className="min-h-screen relative overflow-x-hidden max-w-full bg-[#51accc]">
      <style>{rainbowCss}</style>

      {/* Back Button - Pedestrian Walking Icon */}
      <Link 
        href="/" 
        className="fixed top-6 left-6 z-50 hover:opacity-70 transition-opacity"
        aria-label="Back to home"
      >
        <Image
          src={blob + "shopbackgraphic-gsp6xSREHWIHMaQItX32IY1G50QPxP.png"}
          alt="Back"
          width={24}
          height={32}
          className="w-6 h-auto"
        />
      </Link>

      {/* Vertical collage, left of center */}
      <main className="relative z-10 min-h-screen py-20">
        <section className="ml-[10vw] flex flex-col items-start md:ml-[16vw]">
          {works.map((work) => {
            const isGif = work.image.endsWith(".gif")
            // show the file at its own ratio, without cropping
            const uncropped = work.original || (isGif && !work.wide)
            const image = (
              <Image
                src={work.image}
                alt={work.name}
                width={800}
                height={800}
                unoptimized={isGif || Boolean(work.dissolveTo) || work.image.includes("res.cloudinary.com")}
                className={`block h-auto transition-opacity duration-1500 ease-in-out hover:opacity-0 ${uncropped ? "" : "object-cover"} ${work.width}`}
                style={uncropped ? undefined : { aspectRatio: work.ratio }}
              />
            )
            const picture = work.swapTo ? (
              <div className="relative w-fit transition-opacity duration-1500 ease-in-out hover:opacity-0">
                {image}
                <Image src={work.swapTo} alt="" fill unoptimized className="swap object-cover" style={work.swapSec ? { animationDuration: `${work.swapSec}s` } : undefined} />
              </div>
            ) : (
              image
            )
            // every thumbnail with an href opens its page
            const wrap = (className: string, children: ReactNode, style?: CSSProperties) =>
              work.href ? (
                <Link key={work.name} href={work.href} className={`block ${className}`} style={style}>
                  {children}
                </Link>
              ) : (
                <div key={work.name} className={className} style={style}>
                  {children}
                </div>
              )
            if (work.crop) {
              // show only this part of the original picture
              const { x, y, w, h, sourceW, sourceH } = work.crop
              return wrap(
                `relative overflow-hidden transition-opacity duration-1500 ease-in-out hover:opacity-0 ${work.width} ${work.offset}`,
                <>
                  <Image
                    src={work.image}
                    alt={work.name}
                    width={sourceW}
                    height={sourceH}
                    unoptimized
                    className="absolute h-auto max-w-none"
                    style={{ width: `${(sourceW / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
                  />
                </>,
                { aspectRatio: `${w} / ${h}` },
              )
            }
            if (work.dissolveTo) {
              // the second picture dissolves in over the first, then out again
              return wrap(
                `relative w-fit transition-opacity duration-1500 ease-in-out hover:opacity-0 ${work.offset}`,
                <>
                  {picture}
                  <Image
                    src={work.dissolveTo}
                    alt=""
                    fill
                    unoptimized
                    className="dissolve object-cover"
                    style={{ objectPosition: "center 30%" }}
                  />
                  {work.titleCard && (
                    <Image src={work.titleCard} alt="fake documentary" fill unoptimized className="title-cut object-cover" />
                  )}
                </>,
              )
            }
            if (work.rainbow) {
              return wrap(
                `relative isolate w-fit transition-opacity duration-1500 ease-in-out hover:opacity-0 ${work.offset}`,
                <>
                  {picture}
                  <span aria-hidden="true" className="rainbow pointer-events-none absolute inset-0" />
                </>,
              )
            }
            return wrap(`w-fit ${work.offset}`, picture)
          })}
        </section>
      </main>
    </div>
  )
}