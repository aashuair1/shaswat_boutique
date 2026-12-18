
import { lines } from '../config'
import categoriesCsv from './categories.csv?raw'
import itemsCsv from './items.csv?raw'
import galleryCsv from './gallery.csv?raw'

// CSV reader: handles quoted values, commas inside quotes,
// Excel BOM and blank lines.
function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let quoted = false

  const src = text.replace(/^\uFEFF/, '')

  for (let i = 0; i < src.length; i++) {
    const c = src[i]

    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        cell += '"'
        i++
      } else if (c === '"') {
        quoted = false
      } else {
        cell += c
      }
    } else if (c === '"') {
      quoted = true
    } else if (c === ',') {
      row.push(cell)
      cell = ''
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && src[i + 1] === '\n') i++

      row.push(cell)
      rows.push(row)

      row = []
      cell = ''
    } else {
      cell += c
    }
  }

  row.push(cell)
  rows.push(row)

  const [head, ...body] = rows.filter(
    (r) => r.some((x) => x.trim())
  )

  if (!head) return []

  const keys = head.map(
    (h) => h.trim().toLowerCase()
  )

  return body.map((r) =>
    Object.fromEntries(
      keys.map((k, i) => [k, (r[i] || '').trim()])
    )
  )
}

// Generate image paths.
const photo = (folder, file) =>
  file ? encodeURI(`/${folder}/${file.trim()}`) : ''

// Read categories.
const categories = parseCsv(categoriesCsv)

// Read products and support multiple image paths.
//
// `images` column format:
// photo1.jpg|photo2.jpg|photo3.jpg
//
// Existing `image` column is also supported.

const items = parseCsv(itemsCsv).map((item) => {
  const images = item.images
    ? item.images
        .split('|')
        .map((file) => photo('items', file))
        .filter(Boolean)
    : item.image
      ? [photo('items', item.image)]
      : []

  return {
    ...item,
    src: images[0] || '',
    images,
  }
})

// Connect lines -> categories -> products.
export const catalog = lines.map((line) => ({
  ...line,

  categories: categories
    .filter((category) => category.line === line.id)
    .map((category) => ({
      ...category,

      items: items.filter(
        (item) => item.category === category.id
      ),
    })),
}))

// Journey gallery.
export const gallery = parseCsv(galleryCsv)
  .filter((g) => g.image)
  .map((g) => ({
    ...g,
    src: photo('work', g.image),
  }))
