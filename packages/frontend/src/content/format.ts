export const pct = (value: number, digits = 1) =>
  `${(value * 100).toFixed(digits)}%`;

export const points = (value: number) => `${Math.abs(value).toFixed(1)} points`;

export const signedPoints = (value: number) =>
  `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value).toFixed(1)}`;

export const signed = (value: number) =>
  `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value).toFixed(0)}`;

export const pounds = (value: number) => `£${value.toFixed(2)}`;

export const days = (value: number) =>
  `${Number.isInteger(value) ? value : value.toFixed(1)} days`;
