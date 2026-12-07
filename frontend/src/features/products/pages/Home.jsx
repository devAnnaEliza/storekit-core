import { useEffect, useState } from 'react'

import { homeConfig } from '@/config/store/home.config'
import ProductCard from '@/features/products/components/ProductCard'
import { getProducts } from '@/features/products/services/products.service'

import './Home.css'

function Home() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)
  const { hero } = homeConfig

  useEffect(() => {
    const controller = new AbortController()

    getProducts({ signal: controller.signal })
      .then((data) => {
        if (controller.signal.aborted) return
        setProducts(data)
        setStatus('loaded')
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('error')
      })

    return () => controller.abort()
  }, [attempt])

  return (
    <>
      <section className="home-hero">
        <div className="home-hero__content">
          <h1>{hero.title}</h1>
          <p>{hero.description}</p>
          <a href="#catalog" className="home-hero__button">
            {hero.primaryAction} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <img
          className="home-hero__image"
          src={hero.image}
          alt={hero.imageAlt}
          fetchPriority="high"
        />
      </section>

      <section id="catalog" className="home-catalog" aria-labelledby="catalog-title">
        <header className="home-catalog__header">
          <h2 id="catalog-title">Catálogo</h2>
          {status === 'loaded' && products.length > 0 && (
            <p>{products.length} {products.length === 1 ? 'produto' : 'produtos'}</p>
          )}
        </header>

        {status === 'loading' && <p role="status">Carregando produtos…</p>}

        {status === 'error' && (
          <div className="home-feedback">
            <p role="alert">Não foi possível carregar os produtos.</p>
            <button
              type="button"
              onClick={() => {
                setStatus('loading')
                setAttempt((previous) => previous + 1)
              }}
            >
              Tentar novamente
            </button>
          </div>
        )}

        {status === 'loaded' && (products.length ? (
          <div className="home-catalog__grid">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : <p role="status">Nenhum produto disponível no momento.</p>)}
      </section>
    </>
  )
}

export default Home
