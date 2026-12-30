import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { cizimler, type CizimAdi } from './cizimler';

const adlar = Object.keys(cizimler) as [CizimAdi, ...CizimAdi[]];

const yazilar = defineCollection({
  loader: glob({ base: './src/content/yazilar', pattern: '**/*.md' }),
  schema: z.object({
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
        }),
      )
      .min(1),
    cizim: z.enum(adlar).optional(),
    taslak: z.boolean().default(false),
  }),
});

export const collections = { yazilar };
