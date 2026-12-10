import React from 'react';

/**
 * Illustrations of Naval, cut from the caricature sheets into public/assets/img/caricatures/.
 * "naval-*" are transparent cut-outs (one consistent style, work on light and dark backgrounds);
 * "cartoon-*" are rectangular scenes with a dark blue background, so show them with rounded corners.
 * Width and height are the files' real pixel sizes, used to reserve space and avoid layout shift.
 */
export const CARICATURES = {
  'naval-thumbs-up': [392, 333],
  'naval-sad': [366, 328],
  'naval-amazed': [380, 331],
  'naval-confused': [380, 326],
  'naval-idea': [384, 334],
  'naval-reading': [376, 344],
  'naval-relaxed': [378, 342],
  'naval-standing': [226, 343],
  'naval-coding': [390, 336],
  'naval-running-late': [276, 335],
  'naval-meditating': [376, 336],
  'naval-whiteboard': [386, 336],
  'cartoon-happy': [525, 575],
  'cartoon-sad': [340, 575],
  'cartoon-amazed': [448, 575],
  'cartoon-confused': [448, 575],
  'cartoon-frustrated': [448, 480],
  'cartoon-confident': [448, 480],
  'cartoon-reading': [448, 480],
  'cartoon-thinking': [448, 480],
  'cartoon-super-intelligent': [597, 505],
  'cartoon-eureka': [512, 505],
  'cartoon-coding-pro': [683, 505],
  'cartoon-advanced-concepts': [597, 404],
  'cartoon-teamwork': [576, 340],
} as const;

export type CaricatureName = keyof typeof CARICATURES;

interface CaricatureProps {
  name: CaricatureName;
  className?: string;
  /** Leave empty (the default) when the image is decorative. */
  alt?: string;
}

const Caricature: React.FC<CaricatureProps> = ({ name, className = '', alt = '' }) => {
  const [width, height] = CARICATURES[name];
  return (
    <img
      src={`/assets/img/caricatures/${name}.webp`}
      width={width}
      height={height}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading="lazy"
      decoding="async"
      className={`${name.startsWith('cartoon-') ? 'rounded-2xl' : ''} ${/(^|\s)h-/.test(className) ? '' : 'h-auto'} select-none ${className}`}
    />
  );
};

export default Caricature;

/**
 * A caricature placed in a dark page banner. Give the banner `relative overflow-hidden`.
 * Cut-outs stand on the banner's bottom edge; framed cartoons sit centred on the right.
 * Shown only on wide screens, where it clears the banner text.
 */
export const HeroCaricature: React.FC<{ name: CaricatureName; show?: string; className?: string }> = ({ name, show = 'xl:block', className = '' }) => (
  <Caricature
    name={name}
    className={`pointer-events-none absolute hidden ${show} right-[max(2rem,calc((100%_-_1280px)/2_+_2rem))] ${
      name.startsWith('cartoon-') ? 'top-[12%] h-[76%] w-auto shadow-2xl ring-1 ring-white/10' : 'bottom-0 w-52'
    } ${className}`}
  />
);
