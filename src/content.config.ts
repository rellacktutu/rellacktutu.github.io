import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { cizimler, type CizimAdi } from './cizimler';

const adlar = Object.keys(cizimler) as [CizimAdi, ...CizimAdi[]];

const yazilar = defineCollection({
  loader: glob({ base: './src/content/yazilar', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    baslik: z.string(),
    ozet: z.string(),
    tarih: z.coerce.date(),
    eserler: z
      .array(
        z.object({
          tur: z.enum(['kitap', 'film']),
          ad: z.string(),
          kisi: z.string(),
          yil: z.number().optional(),
          // 1 ile 5 arası yıldız. Yazılmazsa yıldız görünmez.
          puan: z.number().int().min(1).max(5).optional(),
        }),
      )
      .min(1),
    cizim: z.enum(adlar).optional(),
    // Kitabın ya da filmin kapak görseli. Varsa çizimin yerine geçer.
    kapak: image().optional(),
    // Kitaplar sayfasındaki yıl başlığı. Yazılmazsa yazının tarihinden alınır.
    bolum: z.number().int().optional(),
    // Yazı Türkçe değilse dili, örneğin "en".
    dil: z.string().default('tr'),
    taslak: z.boolean().default(false),
  }),
});

export const collections = { yazilar };
