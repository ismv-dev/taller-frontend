export function getMagnitudeColor(magnitud) {
  const value = Number.isFinite(magnitud) ? magnitud : 0;

  let h;
  let s;
  let l;

  if (value <= 2.0) {
    h = 130;
    s = 62;
    l = 36;
  } else if (value <= 5.0) {
    const t = (value - 2.0) / 3.0;
    h = 130 - t * 82;
    s = 62 + t * 32;
    l = 36 + t * 14;
  } else if (value < 7.0) {
    const t = (value - 5.0) / 2.0;
    h = 48 - t * 48;
    s = 94 - t * 16;
    l = 50 - t * 6;
  } else {
    h = 0;
    s = 78;
    l = 42;
  }

  const backgroundColor = `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
  const textColor = h >= 40 && h <= 90 ? '#1a1a1a' : '#ffffff';

  return { backgroundColor, textColor };
}

export const FILTER_SEVERITY_STYLES = {
  Leve: {
    filledBg: 'hsl(130, 62%, 36%)',
    filledText: '#ffffff',
    outlinedBorder: 'hsl(130, 62%, 36%)',
    outlinedText: 'hsl(130, 62%, 30%)',
    hoverBg: 'hsla(130, 62%, 36%, 0.12)',
  },
  Moderado: {
    filledBg: 'hsl(48, 94%, 50%)',
    filledText: '#1a1a1a',
    outlinedBorder: 'hsl(45, 88%, 42%)',
    outlinedText: 'hsl(42, 85%, 30%)',
    hoverBg: 'hsla(48, 94%, 50%, 0.18)',
  },
  Fuerte: {
    filledBg: 'hsl(0, 78%, 44%)',
    filledText: '#ffffff',
    outlinedBorder: 'hsl(0, 78%, 44%)',
    outlinedText: 'hsl(0, 78%, 38%)',
    hoverBg: 'hsla(0, 78%, 44%, 0.12)',
  },
};
