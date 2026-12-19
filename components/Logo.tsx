import Image from 'next/image'

/** The badge carries its own navy ring and transparent corners, so it sits straight on the dark page. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <Image
      src="/logo.webp"
      alt=""
      width={size}
      height={size}
      priority
      className="shrink-0 rounded-full"
      style={{ width: size, height: size }}
    />
  )
}
