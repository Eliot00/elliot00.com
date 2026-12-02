import Image from 'next/image'

const IMAGE_STYLES = 'mx-auto my-2 shadow-lg dark:shadow-black/30'

export default function SmartImage({
  src,
  alt,
  width,
  height,
  unoptimized = false,
}: {
  src: string
  alt: string
  width?: number
  height?: number
  unoptimized?: boolean
}) {
  if (!width || !height) {
    // 外部图片无法探测尺寸时，用 0x0 + 100% 宽度让它自适应，
    // 否则 Next 会因为缺少 width/height 直接报错。
    return (
      <Image
        className={IMAGE_STYLES}
        src={src}
        alt={alt}
        width={0}
        height={0}
        sizes="100vw"
        style={{ width: '100%', height: 'auto' }}
        unoptimized
      />
    )
  }

  if (unoptimized) {
    return (
      <Image
        className={IMAGE_STYLES}
        src={src}
        alt={alt}
        width={width}
        height={height}
        unoptimized
      />
    )
  }

  return (
    <Image
      className={IMAGE_STYLES}
      src={src}
      alt={alt}
      width={width}
      height={height}
    />
  )
}
