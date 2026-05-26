import { products, categories } from './products'

const categoryLabels = {
  anillos: 'Anillos de compromiso',
  collares: 'Collares',
  pulseras: 'Pulseras',
  aretes: 'Aretes',
}

const descriptions = {
  anillos:
    'El anillo de compromiso simboliza el amor eterno. En Jyerias cada pieza se elabora a mano con diamantes certificados y oro de la más alta pureza, para un brillo que perdura toda la vida.',
  collares:
    'Nuestros collares combinan elegancia atemporal y diseño contemporáneo. Perfectos para regalar o para elevar tu estilo diario con piezas que hablan por sí solas.',
  pulseras:
    'Pulseras diseñadas para acompañarte en cada momento. Desde perlas clásicas hasta tennis de diamantes, encuentra la pieza que refleje tu personalidad.',
  aretes:
    'Aretes que enmarcan tu rostro con luz y sofisticación. Materiales nobles y acabados impecables en cada creación de nuestra casa.',
}

const stylePresets = {
  anillos: [
    { id: 'solitario', label: 'Solitario Clásico', image: 'https://images.unsplash.com/photo-1603561591411-07134e445a2a?w=400&q=80' },
    { id: 'pave', label: 'Solitario Pavé', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80' },
    { id: 'diseno', label: 'Diseño Solitario', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80' },
    { id: 'halo', label: 'Halo', image: 'https://images.unsplash.com/photo-1603561591411-07134e445a2a?w=400&q=80' },
    { id: 'vintage', label: 'Vintage', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80' },
    { id: 'trilogy', label: 'Trilogy', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80' },
  ],
  collares: [
    { id: 'veneciana', label: 'Cadena veneciana', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80' },
    { id: 'pave-c', label: 'Pavé', image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&q=80' },
    { id: 'choker', label: 'Choker', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80' },
    { id: 'dije', label: 'Con dije', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80' },
  ],
  pulseras: [
    { id: 'perlas', label: 'Perlas clásicas', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80' },
    { id: 'tennis', label: 'Tennis', image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&q=80' },
    { id: 'artdeco', label: 'Art déco', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80' },
  ],
  aretes: [
    { id: 'studs', label: 'Studs', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80' },
    { id: 'argolla', label: 'Argolla', image: 'https://images.unsplash.com/photo-1617032213628-78c606ad9844?w=400&q=80' },
    { id: 'largos', label: 'Largos de gala', image: 'https://images.unsplash.com/photo-1617032213628-78c606ad9844?w=400&q=80' },
  ],
}

function buildVariants(product) {
  const metals = [
    { id: 'oro-amarillo', label: 'Oro amarillo 18K', priceModifier: 0 },
    { id: 'oro-blanco', label: 'Oro blanco 18K', priceModifier: 80000 },
    { id: 'oro-rosa', label: 'Oro rosa 14K', priceModifier: 45000 },
    { id: 'platino', label: 'Platino', priceModifier: 320000 },
  ]

  const sizes =
    product.category === 'anillos'
      ? [
          { id: 'talla-5', label: 'Talla 5', priceModifier: 0 },
          { id: 'talla-6', label: 'Talla 6', priceModifier: 0 },
          { id: 'talla-7', label: 'Talla 7', priceModifier: 0 },
          { id: 'talla-8', label: 'Talla 8', priceModifier: 0 },
        ]
      : product.category === 'pulseras'
        ? [
            { id: 's', label: '16 cm', priceModifier: 0 },
            { id: 'm', label: '18 cm', priceModifier: 0 },
            { id: 'l', label: '20 cm', priceModifier: 15000 },
          ]
        : []

  return {
    metals,
    sizes,
  }
}

export function getProductById(id) {
  const base = products.find((p) => p.id === id)
  if (!base) return null

  const { metals, sizes } = buildVariants(base)

  return {
    ...base,
    categoryLabel: categoryLabels[base.category] || 'Joyería',
    description: descriptions[base.category] || descriptions.anillos,
    lifestyleImage: base.hoverImage,
    styles: stylePresets[base.category] || stylePresets.anillos,
    variants: { metals, sizes },
  }
}

export function getSimilarProducts(id, limit = 4) {
  const current = products.find((p) => p.id === id)
  if (!current) return []

  const sameCategory = products.filter(
    (p) => p.id !== id && p.category === current.category
  )
  const others = products.filter(
    (p) => p.id !== id && p.category !== current.category
  )

  return [...sameCategory, ...others].slice(0, limit)
}

export function getCategoryBreadcrumb(category) {
  const cat = categories.find((c) => c.id === category)
  return cat?.label || 'Comercio'
}
