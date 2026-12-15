import Image from 'next/image';

const posters = Array.from({ length: 16 }, (_, i) => `/images/posters/tp-${String(i + 1).padStart(2, '0')}.webp`);

/**
 * Two slow rows of small film and series posters moving in opposite
 * directions. Pure CSS: pauses on hover/focus, becomes a swipeable row
 * under reduced motion. Decorative, so the images carry no alt text.
 */
export default function PosterMarquee() {
  const rowA = posters.slice(0, 8);
  const rowB = posters.slice(8);
  const row = (list, cls) => (
    <div className={`posters__row ${cls}`}>
      <ul className="posters__track">
        {[...list, ...list].map((src, i) => (
          <li key={`${src}-${i}`} aria-hidden={i >= list.length ? 'true' : undefined}>
            <Image src={src} alt="" width={300} height={450} sizes="120px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="posters" role="img" aria-label="A moving strip of film and series posters from the on-demand library">
      {row(rowA, 'posters__row--a')}
      {row(rowB, 'posters__row--b')}
    </div>
  );
}
