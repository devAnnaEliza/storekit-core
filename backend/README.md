# StoreKit Core — Backend

Backend do StoreKit Core desenvolvido com FastAPI, PostgreSQL e SQLAlchemy.

---

# Stack

- FastAPI
- SQLAlchemy
- PostgreSQL
- Alembic
- Neon

---

# Funcionalidades atuais

- API de produtos
- Variantes de produto
- Integração com PostgreSQL
- Migrations com Alembic
- Estrutura modular
- Preparação para expansão futura

---

# Estrutura

```txt
backend/
├── app/
│   ├── core/
│   ├── db/
│   ├── models/
│   ├── routes/
│   └── schemas/
├── migrations/
└── requirements.txt
```

---

# Rotas atuais

```txt
GET /products/
GET /health
```

---

# Executando

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

---

## Origem da loja

Em produção, defina `FRONTEND_URL` com a origem exata da loja. Para a demo, use `https://storekit-core.vercel.app`. O backend também aceita as origens locais do Vite na porta 5173.

# Objetivo

Fornecer uma API reutilizável e escalável para múltiplas lojas utilizando a mesma base estrutural.