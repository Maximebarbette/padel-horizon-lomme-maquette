/**
 * Interrupteur des nouvelles pages de Lille-Lomme (dossier src/pages/lille-lomme/).
 *
 * false (actuellement) : les pages se construisent et s'affichent sur le site de test (test.padel-horizon.com),
 *   mais sont retirées du vrai site : padel-horizon.com garde les pages WordPress de Lille-Lomme.
 * true : les pages /lille-lomme/ sont mises en ligne sur padel-horizon.com. À faire par Yasser seulement,
 *   le jour de la bascule, en même temps que les redirections des 25 anciennes adresses (ovh/htaccess-bloc.txt).
 */
export const LOMME_ACTIVE = false;
