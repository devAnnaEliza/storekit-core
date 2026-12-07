import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'

import { storeConfig } from '@/config/store/store.config'
import { CartContext } from '@/features/cart/context/cart-context'
import { createOrder } from '@/features/checkout/services/orders.service'

const CARD_PRICE = 55

export default function CheckoutPage() {
  const { cartItems, clearCart } = useContext(CartContext)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function buildWhatsappMessage(order) {
    const itemsMessage = order.items
      .map(
        (item) =>
          `- ${item.product_name}
    Tamanho: ${item.variant_name}
    Quantidade: ${item.quantity}`,
      )
      .join('\n\n')

    return `Olá! Quero finalizar minha reserva na ${storeConfig.brand.name}.

Pedido: ${order.order_number}

${itemsMessage}

Forma de pagamento:
- Dinheiro/Pix: R$ 50,00
- Cartão: R$ 55,00`
  }

  async function handleSendOrder() {
    try {
      setIsSubmitting(true)
      setErrorMessage('')

      const order = await createOrder(cartItems)
      const whatsappMessage = buildWhatsappMessage(order)

      const whatsappUrl = `https://wa.me/${storeConfig.contact.whatsapp}?text=${encodeURIComponent(
        whatsappMessage,
      )}`

      clearCart()
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    } catch (error) {
      const detail = error?.response?.data?.detail

      setErrorMessage(
        detail ||
          'Não foi possível finalizar a reserva. Verifique os itens e tente novamente.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-2xl flex-col items-center justify-center px-6 py-10 text-center">
        <p className="font-ui text-xs font-semibold uppercase tracking-[0.35em] text-(--color-brand-accent)">
          Checkout
        </p>

        <h1 className="font-brand mt-4 text-4xl font-normal tracking-wide text-(--color-heading) sm:text-5xl">
          Carrinho vazio
        </h1>

        <p className="font-body mt-4 max-w-md text-sm leading-7 text-(--color-text-muted)">
          Adicione um produto ao carrinho antes de finalizar seu pedido.
        </p>

        <Link
          to="/"
          className="font-ui mt-8 rounded-sm bg-(--color-brand-accent) px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-(--color-brand-primary)"
        >
          Voltar para a loja
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-8 sm:py-6 lg:py-7">
      <Link
        to="/cart"
        className="font-ui mb-8 inline-flex text-sm font-medium text-(--color-text-muted) transition hover:text-(--color-brand-accent)"
      >
        ← Voltar ao carrinho
      </Link>

      <section className="mb-6">
        <p className="font-ui text-xs font-semibold uppercase tracking-[0.35em] text-(--color-brand-accent)">
          Checkout
        </p>

        <h1 className="font-brand mt-3 text-4xl font-normal tracking-wide text-(--color-heading) sm:text-5xl lg:text-6xl">
          Finalizar reserva
        </h1>

        <p className="font-body mt-4 max-w-2xl text-base leading-8 text-(--color-text-muted)">
          Confira os detalhes antes de enviar sua reserva para atendimento via
          WhatsApp.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_380px] lg:gap-8">
        <div className="space-y-4">
          {cartItems.map((item) => (
            <article
              key={`${item.productId}-${item.variantId}`}
              className="rounded-sm border border-(--color-border) bg-(--color-surface-light) p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-ui text-xs font-semibold uppercase tracking-[0.25em] text-(--color-brand-accent)">
                    Produto
                  </p>

                  <h2 className="font-ui mt-2 text-lg font-semibold text-(--color-heading)">
                    {item.productName}
                  </h2>

                  <div className="font-body mt-3 space-y-1 text-sm text-(--color-text-muted)">
                    <p>Tamanho: {item.variantName}</p>
                    <p>Quantidade: {item.quantity}</p>
                  </div>
                </div>

                <div className="rounded-sm border border-(--color-border) bg-(--color-surface-light) px-4 py-3 text-left sm:text-right">
                  <p className="font-body text-xs text-(--color-text-muted)">
                    Valor unitário
                  </p>

                  <p className="font-ui mt-1 text-base font-semibold text-(--color-heading)">
                    R$ {Number(item.price).toFixed(2)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="h-fit rounded-sm border border-(--color-border) bg-(--color-surface-light) p-6 lg:sticky lg:top-28">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.25em] text-(--color-brand-accent)">
            StoreKit Core
          </p>

          <h2 className="font-ui mt-3 text-xl font-semibold text-(--color-heading)">
            Detalhes da reserva
          </h2>

          <div className="mt-6 rounded-sm border border-(--color-border) bg-(--color-surface-light) p-4">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.22em] text-(--color-heading)">
              Valores conforme pagamento
            </p>

            <div className="font-body mt-4 space-y-3 text-sm text-(--color-text-muted)">
              <div className="flex justify-between gap-4">
                <span>Pix ou dinheiro</span>
                <span className="font-ui font-semibold text-(--color-heading)">
                  R$ {Number(cartItems[0]?.price || 50).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Cartão</span>
                <span className="font-ui font-semibold text-(--color-heading)">
                  R$ {CARD_PRICE.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <p className="font-body mt-5 text-xs leading-6 text-(--color-text-muted)">
            Ao continuar, sua reserva será registrada, o estoque será atualizado
            e o atendimento seguirá pelo WhatsApp.
          </p>

          {errorMessage && (
            <p className="font-body mt-4 rounded-sm border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-800">
              {errorMessage}
            </p>
          )}

          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSendOrder}
            className="font-ui mt-6 flex w-full justify-center rounded-sm bg-(--color-brand-accent) px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-(--color-brand-primary) disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            {isSubmitting ? 'Registrando reserva...' : 'Enviar pelo WhatsApp'}
          </button>
        </aside>
      </section>
    </div>
  )
}
