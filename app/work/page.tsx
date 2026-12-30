import Image from "next/image"
import Link from "next/link"

// title: sign text, duration: one on/off cycle (s), delay: starting point, color: sign color
const products = [
  {
    id: 1,
    title: "제품 1",
    duration: 3.2,
    delay: 0,
    color: "#7a1680",
    offset: "ml-2",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E1%84%8C%E1%85%A6%E1%84%91%E1%85%AE%E1%86%B71-JJaow7rRQzwOJKssFJeubpXW0V5fQP.jpg",
  },
  {
    id: 2,
    title: "제품 2",
    duration: 4.7,
    delay: -1.3,
    color: "#d6336c",
    offset: "ml-2",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E1%84%8C%E1%85%A6%E1%84%91%E1%85%AE%E1%86%B72-2LiuBizTPvyHnkZJlPPWNaeTBB0qHM.jpg",
  },
  {
    id: 3,
    title: "제품 3",
    duration: 2.6,
    delay: -0.7,
    color: "#1d4ed8",
    offset: "ml-0",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E1%84%8C%E1%85%A6%E1%84%91%E1%85%AE%E1%86%B73-DhxuGLrnyth8jqURExK7fwCujewz8U.jpg",
  },
  {
    id: 4,
    title: "제품 4",
    duration: 5.4,
    delay: -3.1,
    color: "#c2410c",
    offset: "ml-0",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E1%84%8C%E1%85%A6%E1%84%91%E1%85%AE%E1%86%B74-nhoSXU7cPQ93Hg96wLr6qoNN15KpoD.png",
  },
  {
    id: 5,
    title: "제품 5",
    duration: 3.9,
    delay: -2.2,
    color: "#047857",
    offset: "ml-0",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E1%84%8C%E1%85%A6%E1%84%91%E1%85%AE%E1%86%B75-2l6SXg8XE4hb3kVhHFPEitMDHVxXqO.jpg",
  },
  {
    id: 6,
    title: "제품 6",
    duration: 6.1,
    delay: -4.5,
    color: "#111111",
    offset: "ml-1",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E1%84%8C%E1%85%A6%E1%84%91%E1%85%AE%E1%86%B76-6H3oQ8bn4dZ3e0o5mQGB0DiR9Uadlb.jpg",
  },
]

const signCss = `
@keyframes sign-blink {
  0%, 45% { opacity: 1; }
  55%, 90% { opacity: 0; }
  100% { opacity: 1; }
}
.sign { animation: sign-blink infinite ease-in-out; }
@media (prefers-reduced-motion: reduce) {
  .sign { animation: none; }
}
`

export default function WorkPage() {
  return (
    <div className="min-h-screen relative overflow-x-hidden max-w-full">
      <style>{signCss}</style>

      {/* Back Button - Pedestrian Walking Icon */}
      <Link 
        href="/" 
        className="fixed top-6 left-6 z-50 hover:opacity-70 transition-opacity"
        aria-label="Back to home"
      >
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shopbackgraphic-gsp6xSREHWIHMaQItX32IY1G50QPxP.png"
          alt="Back"
          width={24}
          height={32}
          className="w-6 h-auto"
        />
      </Link>

      {/* Background Image */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/background1.JPG-YRmBYD04REGKFKURyQ7pc1Zake9H33.jpeg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Vertical collage, left of center */}
      <main className="relative z-10 min-h-screen py-20">
        <section className="ml-[10vw] flex flex-col items-start md:ml-[16vw]">
          {products.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className={`relative block w-fit ${product.offset}`}>
              <Image
                src={product.image}
                alt={product.title}
                width={800}
                height={800}
                className="block h-auto w-auto max-h-44 max-w-[70vw] cursor-pointer transition-opacity duration-1500 ease-in-out hover:opacity-0 md:max-h-60 md:max-w-[420px]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
              >
                <span
                  className="sign px-2 py-1 text-center text-base font-bold leading-tight text-white md:text-xl"
                  style={{
                    backgroundColor: product.color,
                    animationDuration: `${product.duration}s`,
                    animationDelay: `${product.delay}s`,
                  }}
                >
                  {product.title}
                </span>
              </span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  )
}
