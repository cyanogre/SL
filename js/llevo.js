// Lo que se lleva encima por una misión y no está en la bolsa de las cosas que se usan: sale del estado de la misión,
// así aparece al cogerlo, desaparece al entregarlo y vale también para partidas ya empezadas.
const en = (S, q, ...p) => S.q[q] && p.includes(S.q[q].p);
const L = {
  cajarox: (S) => en(S, 'r1', 0) || (en(S, 'r1', 1) && S.flags.rcaja === 'nada'), fotorox: (S) => en(S, 'r1', 1) && S.flags.rcaja === 'foto',
  cartairis: (S) => en(S, 'i3', 0) || (en(S, 'i3', 1) && S.flags.icarta !== 'echar'), maletaviv: (S) => S.flags.vmaleta && en(S, 'x1', 1),
  fotobenny: (S) => en(S, 'y3', 1), carbon: (S) => S.done.includes('d2'),
};
export const llevo = (S) => Object.keys(L).filter((k) => L[k](S));
