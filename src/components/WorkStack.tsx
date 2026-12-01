// The work on a project page as a React Bits Scroll Stack: one piece per card, each card
// covering the last as you scroll. Set flat for the site: square corners, no blur, no dimming,
// no shadow. Each piece sits whole on its card (contained, never cropped), with its number,
// title and caption in a strip underneath. On phones the stack is switched off in CSS
// (see the project page) and the cards run one after another, each as tall as its piece.
import ScrollStack from './react-bits/scroll-stack';

export interface WorkPiece {
  kind: 'image' | 'video';
  src: string;
  srcset?: string;
  /** Width ÷ height, so a phone can size the card to the piece before it loads */
  ar: number;
  poster?: string;
  loop?: boolean;
  alt: string;
  title: string;
  caption: string;
}

export default function WorkStack({ pieces }: { pieces: WorkPiece[] }) {
  const total = String(pieces.length).padStart(2, '0');
  return (
    <ScrollStack
      className="wstack"
      variant="stack"
      scrollLength={0.9}
      peek={18}
      scaleStep={0.04}
      blur={0}
      dim={0}
      smooth={0}
      cardWidth={1320}
      cardHeight={0.8}
      borderRadius={0}
      showProgress
      showCounter
    >
      {pieces.map((p, i) => (
        <figure className="wcard" key={i}>
          <div className="wcard__media" style={{ ['--ar' as string]: p.ar }}>
            {p.kind === 'image' ? (
              <img src={p.src} srcSet={p.srcset} sizes="(max-width: 767px) 92vw, 1320px" alt={p.alt} loading="lazy" decoding="async" draggable={false} />
            ) : p.loop ? (
              <video src={p.src} poster={p.poster} muted loop playsInline preload="metadata" data-loop aria-label={p.alt} />
            ) : (
              <video src={p.src} poster={p.poster} controls playsInline preload="none" aria-label={p.alt} />
            )}
          </div>
          <figcaption className="wcard__cap">
            <span className="wcard__n d">{String(i + 1).padStart(2, '0')}<i>/{total}</i></span>
            <b>{p.title}</b>
            {p.caption && <span className="t-small">{p.caption}</span>}
          </figcaption>
        </figure>
      ))}
    </ScrollStack>
  );
}
