# Souldja Barber — Landing Page Profissional

Landing page premium para a **Souldja Barber** de Diogo Sousa.
Built with Next.js 14, deploy ready for Vercel.

---

## ✨ O que está incluído

- **Hero cinematográfico** com fotografia animada (zoom subtil) e logo dourada
- **Logo SVG personalizada** com tesouras + monograma (escalável, não pixelizada)
- **Trust bar dourada** com garantias do serviço
- **6 trabalhos em portfolio** com layout assimétrico e overlay no hover
- **Tabela de preços transparente** em três grupos (Cortes, Combo, Extras)
- **Secção Sobre** com foto profissional
- **"Como Funciona" futurista** — timeline animada que se desenha à medida que o utilizador faz scroll, com efeitos cyber/grid e dots pulsantes em dourado
- **WhatsApp flutuante** com animação de pulso
- **Mobile-first** e totalmente responsivo
- **SEO optimizado** com Open Graph e meta tags em pt-PT

---

## 🚀 Deploy na Vercel — 4 minutos

### Passo 1 — Criar repositório no GitHub
1. Vá a [github.com/new](https://github.com/new)
2. Nome: `souldja-barber`
3. Deixe **Public** seleccionado
4. Clique **Create repository**

### Passo 2 — Upload dos ficheiros
1. Na página do novo repositório, clique **"uploading an existing file"**
2. Arraste **toda a pasta** `souldja-final` (excepto `node_modules` se existir)
3. Em baixo, clique **Commit changes**

### Passo 3 — Ligar à Vercel
1. Vá a [vercel.com/new](https://vercel.com/new)
2. Faça login com GitHub
3. Clique **Import** ao lado do repositório `souldja-barber`
4. Clique **Deploy** (a Vercel detecta Next.js automaticamente)

### Passo 4 — Pronto!
Em 2 minutos o site está em `souldja-barber.vercel.app` ✅

---

## 🛠️ Desenvolvimento local (opcional)

```bash
npm install
npm run dev
# Abre em http://localhost:3000
```

---

## 📋 Estrutura do projecto

```
souldja-final/
├── public/                  ← Imagens
│   ├── hero.jpg
│   ├── about.jpg
│   └── p1.jpg ... p6.jpg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js        ← Metadata SEO
│   │   ├── page.js          ← Página principal
│   │   └── page.module.css
│   └── components/
│       ├── Logo.js          ← Logo SVG personalizada
│       ├── Navbar.js
│       ├── HowItWorks.js    ← Secção futurista animada
│       ├── FloatWA.js
│       └── useScrollReveal.js
├── next.config.js
├── package.json
└── README.md
```

---

## ✏️ Personalização rápida

| O que alterar          | Onde                                      |
|------------------------|-------------------------------------------|
| Número do WhatsApp     | `WA_LINK` em `page.js`, `Navbar.js`, `FloatWA.js` |
| Instagram              | `INSTA_LINK` em `page.js`                 |
| Preços                 | Array `SERVICES` em `page.js`             |
| Cores                  | Variáveis CSS em `globals.css`            |
| Fotos do portfolio     | Substituir ficheiros em `/public/`        |

---

## 📝 Conteúdo

Esta landing page **não inclui** testemunhos nem estatísticas falsas.
Quando o cliente tiver reviews reais (Instagram, Google, WhatsApp screenshots),
basta adicionar uma nova secção `Testimonials` em `page.js` com dados reais.
