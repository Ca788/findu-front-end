export type ThemeMode = 'light' | 'dark';

export interface FinduPalette {
  /** Fundo da página. */
  page: string;
  /** Superfície dos cards. */
  panel: string;
  /** Texto principal — também é o fundo do botão primário. */
  ink: string;
  /** Texto sobre `ink`. */
  onInk: string;
  /** Texto secundário. */
  muted: string;
  /** Linhas e bordas finas. */
  line: string;
  /** Trilha de barras de progresso. */
  track: string;
  /** Faixa do topo (hero), com ornamento. */
  band: string;
  /** Superfície de destaque dentro da faixa. */
  feature: string;
  featureMuted: string;
  /** Alerta / saída. */
  negative: string;
  /** Positivo / entrada. */
  positive: string;
}

export const LIGHT_TOKENS: FinduPalette = {
  page: '#F4F0F1',
  panel: '#FFFFFF',
  ink: '#1A1416',
  onInk: '#FFFFFF',
  muted: '#5E4F53',
  line: 'rgba(26, 20, 22, 0.12)',
  track: '#EDE6E8',
  band: '#9E7A83',
  feature: '#1A1416',
  featureMuted: '#D9CFD2',
  negative: '#8A2B3A',
  positive: '#2D6A4D',
};

export const DARK_TOKENS: FinduPalette = {
  page: '#000000',
  panel: '#141112',
  ink: '#F3EEEF',
  onInk: '#141112',
  muted: '#B3A6AA',
  line: 'rgba(255, 255, 255, 0.13)',
  track: '#262022',
  band: '#000000',
  feature: '#1C1819',
  featureMuted: '#B3A6AA',
  negative: '#F08C9C',
  positive: '#86D0A8',
};

export function tokensFor(mode: ThemeMode): FinduPalette {
  return mode === 'dark' ? DARK_TOKENS : LIGHT_TOKENS;
}

/** Guilhochê de traço claro — para a faixa do topo, escura nos dois temas. */
export const ORNAMENT_ON_BAND = '/ornamento-claro.svg';

/** Guilhochê de traço escuro — para superfícies claras. */
export const ORNAMENT_ON_SURFACE = '/ornamento-escuro.svg';

export const FONT_TITLE = "var(--font-shippori), 'Tinos', 'Times New Roman', serif";
export const FONT_BODY = "var(--font-tinos), 'Times New Roman', serif";
export const FONT_LABEL = "var(--font-inter), 'Inter', system-ui, sans-serif";
