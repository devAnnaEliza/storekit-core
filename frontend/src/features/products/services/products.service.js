import { api } from '@/lib/api'

export async function getProducts({ signal } = {}) {
  const { data } = await api.get('/products/', { signal })

  if (!Array.isArray(data)) {
    throw new Error('Resposta inválida do catálogo.')
  }

  return data.map((product) => ({
    ...product,
    image: product.image.startsWith('/static/')
      ? api.getUri({ url: product.image })
      : product.image,
  }))
}

export async function getProductById(id, options) {
  const products = await getProducts(options)

  return products.find((product) => String(product.id) === String(id))
}
