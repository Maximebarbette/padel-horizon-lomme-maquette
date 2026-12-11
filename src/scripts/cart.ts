/**
 * Panier du pro shop, gardé dans le navigateur du visiteur (localStorage).
 * Les prix affichés ici servent seulement à l'affichage : au paiement, le serveur
 * (src/pages/api/checkout.ts) recalcule tout à partir de l'inventaire du club.
 */
export type CartItem = {
  key: string;
  kind: 'racket' | 'shoe';
  slug: string;
  size?: string;
  brand: string;
  name: string;
  price: number;
  img?: string;
  /** Quantité en stock (on ne peut pas en commander plus). */
  max: number;
  qty: number;
};

const KEY = 'ph-cart-v1';
const EVENT = 'cart:change';

export const getCart = (): CartItem[] => {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(c) ? c : [];
  } catch {
    return [];
  }
};

const save = (cart: CartItem[]) => {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* navigation privée : panier non conservé */ }
  memory = cart;
  dispatchEvent(new CustomEvent(EVENT, { detail: cart }));
};
// Copie en mémoire si le stockage est indisponible.
let memory: CartItem[] | null = null;
const read = () => memory ?? getCart();

export const itemKey = (kind: string, slug: string, size?: string) => [kind, slug, size].filter(Boolean).join(':');

/** Ajoute un article ; renvoie false si le stock est déjà atteint. */
export function addToCart(item: Omit<CartItem, 'key' | 'qty'>, qty = 1): boolean {
  const cart = read();
  const key = itemKey(item.kind, item.slug, item.size);
  const line = cart.find((l) => l.key === key);
  if (line) {
    if (line.qty >= line.max) return false;
    line.qty = Math.min(line.max, line.qty + qty);
  } else {
    if (item.max < 1) return false;
    cart.push({ ...item, key, qty: Math.min(item.max, qty) });
  }
  save(cart);
  return true;
}

export function setQty(key: string, qty: number) {
  const cart = read()
    .map((l) => (l.key === key ? { ...l, qty: Math.max(0, Math.min(l.max, qty)) } : l))
    .filter((l) => l.qty > 0);
  save(cart);
}

export const removeItem = (key: string) => save(read().filter((l) => l.key !== key));
export const clearCart = () => save([]);
export const cartCount = (cart = read()) => cart.reduce((n, l) => n + l.qty, 0);
export const cartTotal = (cart = read()) => cart.reduce((n, l) => n + l.qty * l.price, 0);

export function onCartChange(fn: (cart: CartItem[]) => void) {
  addEventListener(EVENT, (e) => fn((e as CustomEvent<CartItem[]>).detail));
  // Panier modifié dans un autre onglet.
  addEventListener('storage', (e) => { if (e.key === KEY) { memory = null; fn(getCart()); } });
}

export const euro = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(n);

/**
 * Met le panier à jour avec les prix et stocks du moment.
 * Renvoie la liste des articles retirés ou réduits faute de stock.
 */
export function refreshCart(lookup: (l: CartItem) => { price: number | null; stock: number } | null): string[] {
  const notes: string[] = [];
  const cart = read().flatMap((l) => {
    const now = lookup(l);
    if (!now) return [l];
    const label = `${l.brand} ${l.name}${l.size ? ` (${l.size})` : ''}`;
    if (now.stock < 1 || now.price == null) { notes.push(`${label} n’est plus en stock`); return []; }
    const qty = Math.min(l.qty, now.stock);
    if (qty < l.qty) notes.push(`${label} : plus que ${now.stock} en stock`);
    return [{ ...l, price: now.price, max: now.stock, qty }];
  });
  const before = JSON.stringify(read());
  if (JSON.stringify(cart) !== before) save(cart);
  return notes;
}
