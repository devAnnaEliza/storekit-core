import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { formatPrice } from '@/lib/currency'
import { useCart } from '@/features/cart/hooks/useCart'
import { getProductById } from '@/features/products/services/products.service'

const SIZE_ORDER = ['P', 'M', 'G', 'GG', 'XG', 'XGG']

function sortVariants(variants = []) {
  return [...variants].sort(
    (a, b) => SIZE_ORDER.indexOf(a.name) - SIZE_ORDER.indexOf(b.name),
  )
}

function Product() {
  const { id } = useParams()

  return <ProductDetail key={id} id={id} />
}

function ProductDetail({ id }) {
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [selectedVariant, setSelectedVariant] = useState(null)
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [feedbackType, setFeedbackType] = useState('success')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProduct() {
      try {
        const data = await getProductById(id, { signal: controller.signal })
        if (controller.signal.aborted || !data) return

        const sortedVariants = sortVariants(data.variants)
        const firstAvailableVariant = sortedVariants.find(
          (variant) => (variant.stock_quantity ?? 0) > 0,
        )

        setProduct(data)
        setSelectedVariant(firstAvailableVariant || null)
      } catch {
        if (!controller.signal.aborted) setLoadError(true)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadProduct()
    return () => controller.abort()
  }, [id])

  if (loading) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center px-6 py-10">
        <p className="font-body text-(--color-text-muted)">Carregando produto...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center px-6 py-10">
        <h1 className="font-ui text-2xl font-semibold text-(--color-heading)">
          {loadError ? 'Não foi possível carregar o produto.' : 'Produto não encontrado.'}
        </h1>
      </div>
    )
  }

  const variants = sortVariants(product.variants)
  const defaultVariant = variants[0]

  const hasSelectableVariants =
    variants.length > 1 || (variants.length === 1 && variants[0].name !== 'Único')


  function handleAddToCart() {
    const variantToAdd = hasSelectableVariants ? selectedVariant : defaultVariant

    if (!variantToAdd) return

    const result = addToCart(product, variantToAdd)

    setFeedbackType(result.success ? 'success' : 'error')
    setFeedbackMessage(result.message)

    setTimeout(() => {
      setFeedbackMessage('')
    }, 3000)
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-8 sm:py-10 lg:py-14">
      <Link
        to="/"
        className="font-ui mb-8 inline-flex text-sm font-medium text-(--color-text-muted) transition hover:text-(--color-brand-accent)"
      >
        ← Voltar para a loja
      </Link>

      <section className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-square w-full bg-(--color-brand-primary) object-contain"
        />

        <div className="flex flex-col">
          <h1 className="font-brand text-4xl font-semibold leading-tight tracking-wide text-(--color-heading) sm:text-5xl lg:text-6xl">
            {product.name}
          </h1>

          <p className="font-body mt-5 max-w-xl text-base leading-8 text-(--color-text-muted)">
            {product.description}
          </p>

          <div className="mt-7 rounded-sm border border-(--color-border) bg-(--color-surface-light) p-5 sm:w-fit">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.22em] text-(--color-text-muted)">
              Preço
            </p>

            <strong className="font-ui mt-2 block text-3xl font-semibold text-(--color-heading)">
              {formatPrice(product.price)}
            </strong>
          </div>

          {hasSelectableVariants && (
            <section className="mt-8">
              <h3 className="font-ui mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-(--color-text-muted)">
                Escolha uma opção
              </h3>

              <div className="flex flex-wrap gap-3">
                {variants.map((variant) => {
                  const isSelected = selectedVariant?.id === variant.id
                  const isUnavailable = (variant.stock_quantity ?? 0) <= 0

                  return (
                    <button
                      key={variant.id}
                      type="button"
                      aria-pressed={isSelected}
                      disabled={isUnavailable}
                      onClick={() => {
                        setSelectedVariant(variant)
                        setFeedbackMessage('')
                      }}
                      className={`font-ui min-w-14 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                        isSelected
                          ? 'border-(--color-brand-accent) bg-(--color-brand-accent) text-white'
                          : 'border-(--color-border) bg-(--color-surface-light) hover:border-(--color-brand-accent)'
                      } disabled:cursor-not-allowed disabled:opacity-50`}
                    >
                      {variant.name}
                    </button>
                  )
                })}
              </div>
            </section>
          )}

          <button
            type="button"
            disabled={!selectedVariant}
            onClick={handleAddToCart}
            className="font-ui mt-8 inline-flex w-full items-center justify-center rounded-sm bg-(--color-brand-accent) px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-(--color-brand-primary) disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 sm:w-fit"
          >
            {selectedVariant ? 'Adicionar ao carrinho' : 'Produto indisponível'}
          </button>

          {feedbackMessage && (
            <p
              className={`font-body mt-5 rounded-2xl border px-4 py-3 text-sm ${
                feedbackType === 'success'
                  ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200'
                  : 'border-red-400/20 bg-red-400/10 text-red-200'
              }`}
            >
              {feedbackMessage}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

export default Product