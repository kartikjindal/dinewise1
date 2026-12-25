import Image from 'next/image'

/** The app window every demo sits in: a dark title bar and a light work area. */
export function Screen({ title, meta, children, className = 'p-4' }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#2b1a14]/15 bg-[#faf6f2] shadow-[0_10px_28px_rgb(43_26_20/0.1)]">
      <div className="flex h-11 flex-none items-center justify-between gap-3 bg-[#2b1a14] px-4 text-white">
        <p className="truncate text-[15px] font-bold">{title}</p>
        <p className="flex-none text-[13px] text-white/75">{meta}</p>
      </div>
      <div className={`flex min-h-0 flex-1 flex-col ${className}`}>{children}</div>
    </div>
  )
}

export const dishPhotoUrl = (id, size = 240) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${size}&q=75`

export function DishPhoto({ id, size = 240, className = '' }) {
  return (
    <Image
      src={dishPhotoUrl(id, size)}
      alt=""
      width={size}
      height={size}
      unoptimized
      loading="eager"
      className={`bg-[#f3e5d8] object-cover ${className}`}
    />
  )
}
