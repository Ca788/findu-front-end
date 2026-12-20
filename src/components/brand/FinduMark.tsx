import type { SVGProps } from 'react';

interface FinduMarkProps extends Omit<SVGProps<SVGSVGElement>, 'viewBox'> {
  size?: number;
  /** Abaixo de 32 px o aro fino some e o traço engrossa. */
  simple?: boolean;
  title?: string;
}

/**
 * Yin-yang dentro de uma moeda: as metades são o que entra e o que sai.
 * Pinta com `currentColor`, então herda a cor do contexto.
 */
export function FinduMark({ size = 32, simple, title, ...props }: FinduMarkProps) {
  const useSimple = simple ?? size < 32;
  const label = title ?? 'Findu';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={title ? 'img' : 'presentation'}
      aria-label={title ? label : undefined}
      aria-hidden={title ? undefined : true}
      style={{ flex: 'none', ...props.style }}
      {...props}
    >
      {useSimple ? (
        <>
          <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="5" />
          <g transform="rotate(-30 50 50)">
            <path
              d="M50,10 A40,40 0 0 0 50,90 A20,20 0 0 0 50,50 A20,20 0 0 1 50,10 Z M50,63.5 L56.5,70 L50,76.5 L43.5,70 Z"
              fill="currentColor"
              fillRule="evenodd"
            />
            <path d="M50,23.5 L56.5,30 L50,36.5 L43.5,30 Z" fill="currentColor" />
          </g>
        </>
      ) : (
        <>
          <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="50" cy="50" r="42.5" fill="none" stroke="currentColor" strokeWidth="0.9" />
          <g transform="rotate(-30 50 50)">
            <path
              d="M50,12 A38,38 0 0 0 50,88 A19,19 0 0 0 50,50 A19,19 0 0 1 50,12 Z M50,62.5 L56.5,69 L50,75.5 L43.5,69 Z"
              fill="currentColor"
              fillRule="evenodd"
            />
            <path d="M50,24.5 L56.5,31 L50,37.5 L43.5,31 Z" fill="currentColor" />
          </g>
        </>
      )}
    </svg>
  );
}
