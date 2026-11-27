/** Prix et stock à jour du pro shop (/api/proshop/), demandés une seule fois par page. */
export type LivePrice = { price: number | null; was: number | null; off: number | null };
export type LiveRacket = LivePrice & { slug: string; qty: number };
export type LiveShoe = LivePrice & { slug: string; sizes: { size: string; qty: number }[] };
export type LiveShop = { live: boolean; rackets: LiveRacket[]; shoes: LiveShoe[] };

let pending: Promise<LiveShop | null> | null = null;
export const liveShop = () =>
  (pending ??= fetch('/api/proshop/', { headers: { accept: 'application/json' } })
    .then((r) => (r.ok ? (r.json() as Promise<LiveShop>) : null))
    .catch(() => null));
