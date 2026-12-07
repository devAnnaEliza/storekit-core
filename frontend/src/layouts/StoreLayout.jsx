import { Link, Outlet } from 'react-router-dom'

import { storeConfig } from '../config/store/store.config'
import { useCart } from '@/features/cart/hooks/useCart'

function StoreLayout() {
  const { cartItems } = useCart()

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <div className="min-h-screen bg-(--color-background) text-(--color-text)">
      <header className="sticky top-0 z-50 border-b border-(--color-border) bg-(--color-surface) backdrop-blur-xl">
        <nav
          aria-label="Loja"
          className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-8"
        >
          <Link to="/" aria-label={`Ir para ${storeConfig.brand.name}`}>
            {storeConfig.brand.logo ? (
              <img
                src={storeConfig.brand.logo}
                alt={storeConfig.brand.name}
                className="h-10 w-auto object-contain sm:h-12"
              />
            ) : (
              <span className="font-heading text-xl font-semibold">
                {storeConfig.brand.name}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`Carrinho com ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
            className="flex items-center gap-2 border border-(--color-border) px-3 py-2 text-sm font-semibold transition-colors hover:border-(--color-brand-accent)"
          >
            Carrinho
            <span className="min-w-6 bg-(--color-brand-primary) px-1.5 py-0.5 text-center text-xs text-white">
              {totalItems}
            </span>
          </Link>
        </nav>
      </header>

      <main className="mx-auto min-h-[calc(100vh-80px)] max-w-7xl px-5 py-5 sm:px-6 sm:py-8 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

export default StoreLayout