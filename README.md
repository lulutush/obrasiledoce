[README.md](https://github.com/user-attachments/files/27142542/README.md)
# obrasiledoce
obrasiledoce
# 🥗 Calorias

Aplicativo web mobile-first para contagem de calorias, construído com React + Vite.

## Funcionalidades

- 14 categorias alimentares (~150 alimentos)
- Base de dados: alimentos clássicos + frutas/legumes tropicais + doces brasileiros + cozinha portuguesa
- 5 macros rastreados: kcal · proteínas · carboidratos · lipídios · fibras (fonte: TACO / Ciqual ANSES, valores arredondados para cima)
- Toggle **Cru / Cozido** com correção automática dos macros
- **Calculadora de BMR** (método Mifflin-St Jeor) + TDEE por nível de atividade
- **Metas diárias** com barras de progresso (Manutenção / Perda de peso / Ganho de massa)
- Mobile-first, zero dependência CSS

## Stack

- React 18 + Vite 5
- Zero biblioteca de UI (estilos inline)
- Fonte Outfit (Google Fonts)

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy no Vercel

1. Faça push deste repositório no GitHub
2. Importe no [vercel.com](https://vercel.com)
3. O Vercel detecta o Vite automaticamente — clique em **Deploy**

Nenhuma variável de ambiente necessária.

## Estrutura

```
calorias/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx       ← banco de dados + toda a lógica
    └── index.css
```

## Notas

- Valores arredondados **para cima** em caso de ambiguidade Ciqual/TACO.
- Coeficiente cru/cozido compensa a perda de água (carnes ×1,25 ; legumes ×1,15 etc.).
- Aplicativo indicativo — não substitui orientação nutricional profissional.
