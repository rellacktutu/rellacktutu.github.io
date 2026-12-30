import { getCollection, type CollectionEntry } from 'astro:content';
import { cizimler } from './cizimler';

export const SITE = 'Rellacktutu7’s writings';

export type Yazi = CollectionEntry<'yazilar'>;

// Taslaklar yalnızca bilgisayarda çalışırken ya da TASLAKLAR=1 ile görünür.
const taslaklarGorunsun = import.meta.env.DEV || process.env.TASLAKLAR === '1';

export async function yazilariGetir() {
  const hepsi = await getCollection('yazilar', ({ data }) => taslaklarGorunsun || !data.taslak);
  return hepsi.sort((a, b) => b.data.tarih.valueOf() - a.data.tarih.valueOf());
}

export const turuOlan = (yazilar: Yazi[], tur: 'kitap' | 'film') =>
  yazilar.filter((y) => y.data.eserler.some((e) => e.tur === tur));

export const eserleri = (yazilar: Yazi[], tur: 'kitap' | 'film') =>
  yazilar.flatMap((y) => y.data.eserler.filter((e) => e.tur === tur).map((eser) => ({ eser, yazi: y })));

export const adres = (y: Yazi) => `/yazilar/${y.id}/`;

export const cizimi = (y: Yazi) => cizimler[y.data.cizim ?? y.data.eserler[0].tur];

export const bolumu = (y: Yazi) => y.data.bolum ?? y.data.tarih.getUTCFullYear();

// Yazıları yıl başlıklarına ayırır, en yeni yıl önce gelir.
export function yillaraAyir(yazilar: Yazi[]) {
  const yillar = [...new Set(yazilar.map(bolumu))].sort((a, b) => b - a);
  return yillar.map((yil) => ({ yil, yazilar: yazilar.filter((y) => bolumu(y) === yil) }));
}

export const tarihYaz = (t: Date) =>
  t.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function etiket(y: Yazi) {
  const turler = new Set(y.data.eserler.map((e) => e.tur));
  if (turler.size === 2) return 'Kitap ve film';
  return turler.has('kitap') ? 'Kitap' : 'Film';
}

export function eserSatiri(y: Yazi) {
  const { eserler } = y.data;
  return eserler.length === 1 ? `${eserler[0].ad}, ${eserler[0].kisi}` : eserler.map((e) => e.ad).join(' ve ');
}
