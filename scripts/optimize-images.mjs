// Gera as imagens otimizadas do site em public/img a partir dos originais em originais/
// Uso: npm run images
import sharp from 'sharp'
import { mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const SRC = 'originais'
const OUT = 'public/img'
mkdirSync(OUT, { recursive: true })

// Fotos usadas no site (galerias + hero + cards)
const photos = [
  'IMG_0508.JPEG', 'IMG_0510.JPEG', 'IMG_0519.JPEG', 'IMG_0547.JPEG', 'IMG_0725.JPEG',
  'IMG_0726.JPEG', 'IMG_0727.JPEG', 'IMG_0728.JPEG', 'IMG_0734.JPEG', 'IMG_0735.JPEG',
  'IMG_0736.JPEG', 'IMG_0737.JPEG', 'IMG_1646.JPEG', 'IMG_1647.JPEG', 'IMG_1648.JPEG',
  'IMG_1649.JPEG', 'IMG_1650.JPEG', 'IMG_2627.JPEG', 'IMG_2783.JPEG', 'IMG_2784.JPEG',
  'IMG_2785.JPEG', 'IMG_2786.JPEG', 'IMG_2881.JPEG', 'IMG_2882.JPEG', 'IMG_2883.JPEG',
  'IMG_2884.JPEG', 'IMG_2911.JPEG', 'IMG_3479.JPEG', 'IMG_3480.JPEG', 'IMG_3481.JPEG',
  'IMG_3483.JPEG', 'IMG_3485.JPEG', 'IMG_3545.PNG', 'IMG_3546.PNG', 'IMG_3548.PNG',
  'IMG_6720.JPEG', 'IMG_6725.JPEG', 'IMG_6731.JPEG', 'IMG_6734.JPEG', 'IMG_6737.JPEG',
  'IMG_6740.JPEG', 'IMG_6741.JPEG', 'IMG_6744.JPEG', 'IMG_6746.JPEG', 'IMG_8318.JPEG',
  'IMG_8323.JPEG', 'IMG_8325.JPEG', 'IMG_8488.JPEG', 'IMG_8491.JPEG', 'IMG_8492.JPEG',
  'IMG_8495.JPEG', 'IMG_8502.JPEG', 'IMG_8505.JPEG', 'IMG_8520.JPEG', 'IMG_8525.JPEG',
  'IMG_8528.JPEG', 'IMG_8532.JPEG',
]

// Imagens dos cards de serviço (miniatura extra)
const thumbs = ['IMG_3479.JPEG', 'IMG_2785.JPEG', 'IMG_2911.JPEG']

const base = (f) => f.replace(/\.[^.]+$/, '').toLowerCase()

const jobs = []

for (const f of photos) {
  const input = join(SRC, f)
  jobs.push(
    sharp(input).rotate()
      .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(join(OUT, `${base(f)}.webp`))
  )
}

for (const f of thumbs) {
  jobs.push(
    sharp(join(SRC, f)).rotate()
      .resize({ width: 800, height: 600, fit: 'cover' })
      .webp({ quality: 75 })
      .toFile(join(OUT, `${base(f)}-thumb.webp`))
  )
}

// Logos e retrato (com transparência)
jobs.push(sharp(join(SRC, 'SIXTEEN LG 2K26 PNG 1.png')).resize({ width: 1000 }).webp({ quality: 90 }).toFile(join(OUT, 'logo-hero.webp')))
jobs.push(sharp(join(SRC, 'SIXTEEN LG 2K26 PNG 2.png')).resize({ width: 800 }).webp({ quality: 90 }).toFile(join(OUT, 'logo.webp')))
jobs.push(sharp(join(SRC, 'l santos whip.png')).webp({ quality: 82 }).toFile(join(OUT, 'luiz-santos.webp')))

// Ícones
const icon = join(SRC, 'SIXTEEN LG 2K26 PNG.png')
const square = { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }
jobs.push(sharp(icon).resize(48, 48, square).png().toFile('public/favicon.png'))
jobs.push(sharp(icon).resize(180, 180, { fit: 'contain', background: '#ffffff' }).flatten({ background: '#ffffff' }).png().toFile('public/apple-touch-icon.png'))

// Imagem de compartilhamento (Open Graph) 1200x630
jobs.push(
  sharp(join(SRC, 'FUNDO SITE.png'))
    .resize(1200, 630, { fit: 'cover' })
    .flatten({ background: '#0A0A0A' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile('public/og-image.jpg')
)

if (!existsSync(SRC)) throw new Error(`Pasta ${SRC}/ não encontrada`)
await Promise.all(jobs)
console.log(`${jobs.length} imagens geradas`)
