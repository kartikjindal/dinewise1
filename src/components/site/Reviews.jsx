import { reviews, tools } from '@/data/site'

function Stars() {
  return (
    <span className="text-[#f5a400]" aria-label="5 out of 5 stars">
      ★★★★★
    </span>
  )
}

export default function Reviews() {
  // The lists are doubled so the marquee loops without a gap.
  const loop = [...reviews, ...reviews]
  const toolLoop = [...tools, ...tools, ...tools, ...tools]

  return (
    <section data-bg="#fff4e0" className="overflow-hidden py-28 text-[#2b1a14]" aria-labelledby="reviews-title">
      <div className="px-5 text-center">
        <h2 id="reviews-title" className="text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
          Don’t take our word for it.
        </h2>
        <p className="mt-3 text-lg">Real Google reviews from the restaurants we work with.</p>
      </div>

      <div className="marquee-wrap mt-12">
        <ul className="marquee gap-5 pl-5" style={{ '--marquee-speed': '70s' }}>
          {loop.map((r, i) => (
            <li
              key={`${r.name}-${i}`}
              aria-hidden={i >= reviews.length ? true : undefined}
              className="flex w-[360px] flex-none flex-col gap-4 rounded-[28px] bg-white p-6 shadow-[0_14px_30px_rgb(43_26_20/0.06)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-1.5deg]"
            >
              <div className="flex items-center justify-between text-sm">
                <Stars />
                <span className="text-[#7a6a64]">{r.when}</span>
              </div>
              <blockquote className="text-[16px] leading-relaxed">“{r.quote}”</blockquote>
              <p className="mt-auto font-semibold">
                {r.name} <span className="font-normal text-[#7a6a64]">· Google review</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="marquee-wrap mt-10">
        <ul className="marquee gap-3 pl-3" data-reverse="" style={{ '--marquee-speed': '45s' }} aria-label="Platforms we work with">
          {toolLoop.map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= tools.length ? true : undefined}
              className="flex-none rounded-full border border-[#e8d5b0] bg-white/50 px-6 py-3 font-semibold"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
