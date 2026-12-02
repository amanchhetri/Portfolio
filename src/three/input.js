// Shared pointer + motion state read by the 3D objects every frame.
// Plain mutable object on purpose: no re-renders, no subscriptions.
export const input = { x: 0, y: 0, reduced: false };

export const INK = {
  sheet: '#0E0E12',
  teal: '#00E5C0',
  pink: '#FF48B0',
  violet: '#4B3BFF',
  paper: '#F2F2F2',
};
