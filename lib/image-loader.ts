/** Pictures are resized ahead of time into public/img/<name>-<width>.webp; the originals are in images/. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH}/img/${src}-${width}.webp`;
}
