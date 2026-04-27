import { useState } from 'react'

// n=nome k=kcal p=proteína l=lipídios c=carboidratos f=fibras (por 100g cru)
const DB = {
  '🥦 Legumes': [
    {n:'Abóbora cabotiá',k:45,p:1.4,l:0.3,c:9.0,f:2.0},
    {n:'Abobrinha',k:17,p:1.2,l:0.3,c:3.0,f:1.1},
    {n:'Alcachofra',k:47,p:3.3,l:0.2,c:10.0,f:5.4},
    {n:'Aspargo',k:20,p:2.2,l:0.1,c:3.0,f:2.0},
    {n:'Berinjela',k:25,p:1.0,l:0.2,c:5.0,f:3.0},
    {n:'Beterraba',k:43,p:1.6,l:0.1,c:9.0,f:2.8},
    {n:'Brócolis',k:35,p:2.8,l:0.4,c:5.0,f:2.6},
    {n:'Cenoura',k:41,p:0.9,l:0.2,c:8.0,f:2.8},
    {n:'Chuchu',k:19,p:0.8,l:0.1,c:4.0,f:1.7},
    {n:'Couve-flor',k:25,p:1.9,l:0.3,c:4.0,f:2.0},
    {n:'Couve galega',k:36,p:3.3,l:0.7,c:4.5,f:2.0},
    {n:'Ervilha',k:81,p:5.4,l:0.4,c:13.0,f:5.1},
    {n:'Espinafre',k:23,p:2.9,l:0.4,c:2.0,f:2.2},
    {n:'Feijão-vagem',k:31,p:1.8,l:0.2,c:5.0,f:3.4},
    {n:'Grelos / Nabiças',k:25,p:2.5,l:0.4,c:2.5,f:2.5},
    {n:'Jiló',k:21,p:0.9,l:0.1,c:4.0,f:2.0},
    {n:'Milho verde',k:86,p:3.2,l:1.2,c:18.0,f:2.7},
    {n:'Maxixe',k:18,p:0.8,l:0.1,c:3.0,f:1.2},
    {n:'Pepino',k:15,p:0.7,l:0.1,c:3.0,f:0.7},
    {n:'Pimentão verde',k:20,p:0.9,l:0.2,c:4.0,f:1.6},
    {n:'Pimentão vermelho',k:31,p:1.0,l:0.3,c:6.0,f:2.1},
    {n:'Quiabo',k:31,p:2.0,l:0.2,c:5.0,f:3.2},
    {n:'Rabanete',k:16,p:0.7,l:0.1,c:3.0,f:1.6},
    {n:'Tomate',k:18,p:0.9,l:0.2,c:3.0,f:1.2},
  ],
  '🍎 Frutas': [
    {n:'Abacaxi',k:50,p:0.5,l:0.1,c:12.0,f:1.4},
    {n:'Banana',k:90,p:1.1,l:0.3,c:21.0,f:2.6},
    {n:'Cereja',k:63,p:1.1,l:0.2,c:14.0,f:1.6},
    {n:'Framboesa',k:52,p:1.2,l:0.7,c:10.0,f:6.5},
    {n:'Kiwi',k:61,p:1.1,l:0.5,c:13.0,f:3.0},
    {n:'Laranja',k:47,p:0.9,l:0.1,c:11.0,f:2.2},
    {n:'Limão',k:29,p:1.1,l:0.3,c:5.0,f:2.8},
    {n:'Maçã',k:52,p:0.3,l:0.2,c:12.0,f:2.4},
    {n:'Melancia',k:30,p:0.6,l:0.2,c:7.0,f:0.4},
    {n:'Melão',k:34,p:0.8,l:0.1,c:8.0,f:0.9},
    {n:'Mirtilos',k:57,p:0.7,l:0.3,c:12.0,f:2.4},
    {n:'Morango',k:32,p:0.7,l:0.3,c:7.0,f:2.0},
    {n:'Pêra',k:56,p:0.4,l:0.1,c:13.0,f:3.1},
    {n:'Pêssego',k:39,p:0.9,l:0.1,c:8.0,f:1.5},
    {n:'Uva',k:72,p:0.7,l:0.2,c:17.0,f:0.9},
    {n:'Ameixa',k:46,p:0.7,l:0.3,c:10.0,f:1.4},
  ],
  '🌿 Frutas & Legumes Tropicais': [
    {n:'Açaí (polpa s/ açúcar)',k:70,p:1.2,l:5.0,c:4.0,f:2.6},
    {n:'Abacate',k:167,p:2.0,l:16.0,c:2.0,f:6.7},
    {n:'Caju (fruta)',k:43,p:1.3,l:0.3,c:8.0,f:1.5},
    {n:'Carambola',k:31,p:1.1,l:0.3,c:6.0,f:2.8},
    {n:'Cupuaçu',k:49,p:1.4,l:0.5,c:10.0,f:3.0},
    {n:'Graviola',k:63,p:1.0,l:0.3,c:14.0,f:3.3},
    {n:'Goiaba',k:68,p:2.6,l:1.0,c:14.0,f:6.0},
    {n:'Inhame',k:118,p:1.5,l:0.1,c:27.0,f:4.1},
    {n:'Jabuticaba',k:58,p:0.7,l:0.1,c:13.5,f:2.0},
    {n:'Jaca',k:95,p:1.7,l:0.3,c:22.0,f:1.5},
    {n:'Manga',k:65,p:0.8,l:0.4,c:15.0,f:1.8},
    {n:'Mandioca / Aipim',k:157,p:1.4,l:0.3,c:38.0,f:1.9},
    {n:'Maracujá',k:68,p:2.0,l:0.7,c:11.0,f:3.3},
    {n:'Mamão (papaya)',k:43,p:0.5,l:0.1,c:10.0,f:1.8},
    {n:'Pitanga',k:40,p:0.8,l:0.4,c:8.5,f:0.5},
    {n:'Umbu',k:42,p:0.8,l:0.4,c:8.0,f:1.0},
  ],
  '🍚 Amidos & Farinhas': [
    {n:'Arroz branco (cru)',k:356,p:7.0,l:0.6,c:80.0,f:1.3},
    {n:'Arroz integral (cru)',k:362,p:8.0,l:2.7,c:76.0,f:3.5},
    {n:'Batata-doce',k:86,p:1.6,l:0.1,c:20.0,f:3.0},
    {n:'Batata inglesa',k:77,p:2.0,l:0.1,c:17.0,f:1.8},
    {n:'Cuscuz nordestino (cru)',k:340,p:7.0,l:1.5,c:74.0,f:3.0},
    {n:'Farinha de mandioca',k:361,p:1.5,l:0.5,c:86.0,f:6.0},
    {n:'Feijão preto (cru)',k:340,p:21.0,l:1.5,c:58.0,f:15.0},
    {n:'Feijão carioca (cru)',k:325,p:22.0,l:1.0,c:55.0,f:25.0},
    {n:'Feijão-de-corda (cru)',k:330,p:23.0,l:1.5,c:55.0,f:25.0},
    {n:'Grão-de-bico (cru)',k:360,p:19.0,l:6.0,c:56.0,f:17.4},
    {n:'Lentilha (crua)',k:338,p:24.0,l:1.0,c:56.0,f:11.7},
    {n:'Macarrão (cru)',k:357,p:12.5,l:1.5,c:73.0,f:3.0},
    {n:'Pão branco',k:270,p:8.0,l:1.5,c:54.0,f:3.0},
    {n:'Pão integral',k:247,p:9.5,l:2.0,c:42.0,f:7.4},
    {n:'Pão de queijo',k:300,p:5.0,l:13.0,c:40.0,f:0.5},
    {n:'Quinoa (crua)',k:368,p:14.0,l:6.0,c:64.0,f:7.0},
    {n:'Tapioca (goma seca)',k:350,p:0.5,l:0.3,c:87.0,f:1.5},
  ],
  '🥣 Cereais & Café da Manhã': [
    {n:'Corn flakes',k:378,p:7.5,l:0.9,c:84.0,f:3.8},
    {n:'Flocos de aveia',k:372,p:13.0,l:7.0,c:62.0,f:10.6},
    {n:'Granola',k:450,p:8.0,l:14.0,c:65.0,f:5.0},
    {n:'Muesli (sem açúcar)',k:359,p:9.0,l:7.5,c:66.0,f:8.5},
    {n:'Achocolatado em pó (Nescau)',k:390,p:5.5,l:5.0,c:80.0,f:3.0},
  ],
  '🥚 Ovos': [
    {n:'Clara de ovo',k:52,p:10.9,l:0.2,c:0.7,f:0.0},
    {n:'Gema de ovo',k:322,p:15.9,l:27.0,c:0.6,f:0.0},
    {n:'Ovo inteiro',k:147,p:12.6,l:10.6,c:0.7,f:0.0},
  ],
  '🥩 Carnes': [
    {n:'Cordeiro — costela',k:290,p:16.5,l:25.0,c:0.0,f:0.0},
    {n:'Cordeiro — pernil',k:185,p:19.0,l:12.0,c:0.0,f:0.0},
    {n:'Costela de boi',k:260,p:17.0,l:21.0,c:0.0,f:0.0},
    {n:'Coxinha de frango (frita)',k:250,p:10.0,l:12.0,c:26.0,f:1.0},
    {n:'Frango — peito c/ pele',k:148,p:21.0,l:7.0,c:0.0,f:0.0},
    {n:'Frango — peito s/ pele',k:112,p:23.5,l:1.8,c:0.0,f:0.0},
    {n:'Frango — coxa c/ pele',k:215,p:18.5,l:15.5,c:0.0,f:0.0},
    {n:'Frango — coxa s/ pele',k:150,p:20.0,l:7.5,c:0.0,f:0.0},
    {n:'Linguiça calabresa',k:320,p:17.0,l:28.0,c:1.5,f:0.0},
    {n:'Mortadela',k:280,p:13.0,l:24.0,c:3.0,f:0.0},
    {n:'Peru — peito',k:104,p:22.5,l:1.5,c:0.0,f:0.0},
    {n:'Picanha',k:280,p:20.0,l:22.0,c:0.0,f:0.0},
    {n:'Porco — filé',k:145,p:21.5,l:6.5,c:0.0,f:0.0},
    {n:'Porco — barriga',k:380,p:14.0,l:35.0,c:0.0,f:0.0},
    {n:'Patinho / Coxão mole',k:135,p:22.0,l:5.0,c:0.0,f:0.0},
    {n:'Alcatra',k:193,p:18.5,l:13.0,c:0.0,f:0.0},
    {n:'Acém moído 15%',k:193,p:18.5,l:13.0,c:0.0,f:0.0},
    {n:'Acém moído 20%',k:234,p:17.0,l:18.0,c:0.0,f:0.0},
    {n:'Vitela — escalope',k:105,p:21.5,l:2.5,c:0.0,f:0.0},
  ],
  '🐟 Peixes & Frutos do Mar': [
    {n:'Atum — lata (ao natural)',k:116,p:25.0,l:1.5,c:0.0,f:0.0},
    {n:'Atum fresco',k:145,p:23.0,l:5.5,c:0.0,f:0.0},
    {n:'Bacalhau dessalgado cozido',k:105,p:23.0,l:1.0,c:0.0,f:0.0},
    {n:'Camarão',k:99,p:20.0,l:1.5,c:0.0,f:0.0},
    {n:'Amêijoas',k:74,p:12.0,l:1.5,c:3.0,f:0.0},
    {n:'Dourada',k:96,p:18.5,l:2.5,c:0.0,f:0.0},
    {n:'Lulas',k:92,p:16.0,l:1.5,c:2.0,f:0.0},
    {n:'Merluza / Pescada',k:82,p:18.0,l:0.7,c:0.0,f:0.0},
    {n:'Polvo cozido',k:82,p:17.0,l:1.0,c:0.0,f:0.0},
    {n:'Robalo',k:97,p:18.0,l:3.0,c:0.0,f:0.0},
    {n:'Salmão',k:208,p:20.0,l:14.0,c:0.0,f:0.0},
    {n:'Sardinha fresca',k:185,p:19.0,l:12.0,c:0.0,f:0.0},
    {n:'Solha / Linguado',k:83,p:17.0,l:1.2,c:0.0,f:0.0},
    {n:'Tilápia',k:96,p:20.0,l:2.0,c:0.0,f:0.0},
  ],
  '🧀 Laticínios': [
    {n:'Brie / Camembert',k:320,p:20.0,l:27.0,c:0.5,f:0.0},
    {n:'Iogurte grego',k:115,p:5.5,l:9.0,c:4.0,f:0.0},
    {n:'Iogurte natural',k:56,p:4.0,l:1.5,c:6.0,f:0.0},
    {n:'Leite semidesnatado',k:46,p:3.2,l:1.6,c:5.0,f:0.0},
    {n:'Mozzarella',k:250,p:18.0,l:20.0,c:1.0,f:0.0},
    {n:'Parmesão',k:440,p:38.0,l:30.0,c:1.0,f:0.0},
    {n:'Queijo coalho',k:280,p:18.0,l:22.0,c:1.5,f:0.0},
    {n:'Queijo fresco',k:110,p:11.0,l:7.0,c:1.0,f:0.0},
    {n:'Queijo gruyère / Emmental',k:415,p:28.0,l:33.0,c:0.5,f:0.0},
    {n:'Queijo minas frescal',k:264,p:17.4,l:20.0,c:3.2,f:0.0},
    {n:'Requeijão cremoso',k:270,p:8.0,l:25.0,c:3.0,f:0.0},
  ],
  '🫒 Gorduras': [
    {n:'Azeite de oliva',k:900,p:0.0,l:100.0,c:0.0,f:0.0},
    {n:'Manteiga',k:745,p:0.6,l:82.0,c:0.5,f:0.0},
    {n:'Óleo de coco',k:900,p:0.0,l:100.0,c:0.0,f:0.0},
    {n:'Óleo de soja / girassol',k:900,p:0.0,l:100.0,c:0.0,f:0.0},
    {n:'Creme de leite espesso',k:292,p:2.5,l:30.0,c:3.0,f:0.0},
  ],
  '🥫 Molhos & Temperos': [
    {n:'Azeite + limão (tempero)',k:450,p:0.3,l:50.0,c:2.0,f:0.0},
    {n:'Ketchup',k:105,p:1.5,l:0.1,c:25.0,f:0.7},
    {n:'Maionese',k:680,p:1.5,l:75.0,c:2.0,f:0.0},
    {n:'Molho bechamel',k:135,p:3.5,l:8.0,c:12.0,f:0.3},
    {n:'Molho de tomate caseiro',k:55,p:1.8,l:2.5,c:8.0,f:1.5},
    {n:'Molho shoyu',k:60,p:6.0,l:0.1,c:7.0,f:0.8},
    {n:'Mostarda',k:77,p:4.0,l:4.0,c:6.0,f:3.0},
    {n:'Vinagrete clássico',k:270,p:0.2,l:30.0,c:3.0,f:0.0},
    {n:'Vinagrete light',k:120,p:0.2,l:13.0,c:4.0,f:0.0},
    {n:'Molho verde ≈ chimichurri',k:180,p:1.5,l:18.0,c:3.0,f:1.5},
  ],
  '🍫 Sobremesas Clássicas': [
    {n:'Biscoito (tipo maisena)',k:440,p:7.0,l:12.0,c:70.0,f:2.0},
    {n:'Chocolate ao leite',k:545,p:7.0,l:31.0,c:57.0,f:3.0},
    {n:'Chocolate amargo 70%',k:570,p:7.5,l:40.0,c:45.0,f:11.0},
    {n:'Compota sem açúcar',k:44,p:0.3,l:0.2,c:10.0,f:1.5},
    {n:'Geleia',k:250,p:0.5,l:0.1,c:64.0,f:1.0},
    {n:'Sorvete baunilha',k:195,p:3.5,l:10.0,c:24.0,f:0.0},
    {n:'Mel',k:304,p:0.3,l:0.0,c:82.0,f:0.2},
    {n:'Açúcar',k:400,p:0.0,l:0.0,c:100.0,f:0.0},
  ],
  '🇧🇷 Doces Brasileiros': [
    {n:'Açaí na tigela (c/ granola)',k:160,p:2.5,l:6.0,c:24.0,f:2.5},
    {n:'Bala de coco',k:390,p:1.5,l:10.0,c:73.0,f:1.5},
    {n:'Beijinho (coco)',k:370,p:3.5,l:13.0,c:59.0,f:1.5},
    {n:'Bolacha Trakinas',k:490,p:5.5,l:22.0,c:68.0,f:2.0},
    {n:'Bolo de cenoura c/ cobertura',k:340,p:4.5,l:14.0,c:50.0,f:1.5},
    {n:'Bolo de rolo (goiabada)',k:350,p:4.0,l:12.0,c:57.0,f:1.0},
    {n:'Brigadeiro',k:390,p:4.0,l:14.0,c:62.0,f:0.5},
    {n:'Canjica',k:340,p:7.0,l:1.5,c:73.0,f:3.0},
    {n:'Cocada',k:450,p:3.0,l:18.0,c:69.0,f:3.0},
    {n:'Curau de milho',k:120,p:1.5,l:2.5,c:23.0,f:0.5},
    {n:'Doce de abóbora',k:200,p:0.5,l:0.2,c:51.0,f:1.0},
    {n:'Doce de leite',k:320,p:7.0,l:8.0,c:54.0,f:0.0},
    {n:'Goiabada',k:290,p:0.5,l:0.3,c:74.0,f:1.5},
    {n:'Guaraná Antarctica (100ml)',k:42,p:0.0,l:0.0,c:11.0,f:0.0},
    {n:'Paçoca',k:480,p:14.0,l:22.0,c:57.0,f:4.0},
    {n:'Pão de mel',k:380,p:4.0,l:9.0,c:68.0,f:1.0},
    {n:'Pé de moleque',k:460,p:11.0,l:18.0,c:63.0,f:3.0},
    {n:'Pipoca doce caramelizada',k:380,p:7.0,l:8.0,c:72.0,f:5.0},
    {n:'Pudim de leite condensado',k:190,p:5.0,l:7.0,c:27.0,f:0.0},
    {n:'Quindim',k:380,p:6.0,l:18.0,c:49.0,f:0.0},
    {n:'Sonho (beignet)',k:320,p:5.0,l:14.0,c:45.0,f:0.5},
    {n:'Tapioca doce (coco)',k:280,p:1.5,l:8.0,c:50.0,f:2.0},
  ],
  '🇵🇹 Cozinha Portuguesa': [
    {n:'Alheira (linguiça)',k:290,p:14.0,l:22.0,c:12.0,f:1.5},
    {n:'Bacalhau à Brás (porção)',k:230,p:16.0,l:14.0,c:12.0,f:0.5},
    {n:'Bolo de arroz',k:340,p:5.0,l:12.0,c:54.0,f:0.5},
    {n:'Bolo de mel (Madeira)',k:360,p:5.0,l:10.0,c:62.0,f:3.0},
    {n:'Broa de milho',k:260,p:6.0,l:3.0,c:52.0,f:4.0},
    {n:'Chouriço',k:400,p:20.0,l:35.0,c:2.0,f:0.0},
    {n:'Leitão assado',k:320,p:22.0,l:26.0,c:0.0,f:0.0},
    {n:'Pastel de nata',k:310,p:5.0,l:15.0,c:39.0,f:0.5},
    {n:'Presunto',k:250,p:27.0,l:16.0,c:0.0,f:0.0},
    {n:'Queijada de Sintra',k:330,p:7.0,l:13.0,c:47.0,f:0.5},
    {n:'Queijo da Serra',k:340,p:20.0,l:29.0,c:0.5,f:0.0},
    {n:'Queijo fresco português',k:110,p:11.0,l:7.0,c:1.0,f:0.0},
    {n:'Suspiro',k:390,p:3.0,l:0.0,c:96.0,f:0.0},
    {n:'Toucinho do céu',k:420,p:9.0,l:22.0,c:51.0,f:1.0},
    {n:'Travesseiro de Sintra',k:380,p:6.0,l:21.0,c:43.0,f:1.0},
  ],
}

const COEFF = {
  '🥦 Legumes': 1.15,
  '🍎 Frutas': 1.10,
  '🌿 Frutas & Legumes Tropicais': 1.10,
  '🍚 Amidos & Farinhas': 1.20,
  '🥣 Cereais & Café da Manhã': 1.00,
  '🥚 Ovos': 1.00,
  '🥩 Carnes': 1.25,
  '🐟 Peixes & Frutos do Mar': 1.20,
  '🧀 Laticínios': 1.00,
  '🫒 Gorduras': 1.00,
  '🥫 Molhos & Temperos': 1.00,
  '🍫 Sobremesas Clássicas': 1.00,
  '🇧🇷 Doces Brasileiros': 1.00,
  '🇵🇹 Cozinha Portuguesa': 1.00,
}

const G = {
  bg:'#0d1117', card:'#161b22', border:'#30363d',
  inp:'#21262d', inpBdr:'#30363d',
  txt:'#e6edf3', muted:'#8b949e', dim:'#6e7681',
  grn:'#3fb950', blue:'#58a6ff', amber:'#d29922',
  purple:'#bc8cff', red:'#f85149', teal:'#39d353',
}

const R0 = v => Math.round(v)
const R1 = v => Math.round(v * 10) / 10

const ATIV = [
  { label: 'Sedentário', val: '1.2' },
  { label: 'Levemente ativo (1–3×/sem)', val: '1.375' },
  { label: 'Moderadamente ativo (3–5×/sem)', val: '1.55' },
  { label: 'Muito ativo (6–7×/sem)', val: '1.725' },
  { label: 'Atleta / trabalho físico intenso', val: '1.9' },
]

function ProgressBar({ label, cur, max, color, unit }) {
  const pct = max > 0 ? Math.min(100, Math.round((cur / max) * 100)) : 0
  const over = max > 0 && cur > max
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: G.muted, fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 11, color: over ? G.red : G.txt, fontWeight: 600 }}>
          {cur}{unit} <span style={{ color: G.dim }}>/ {max}{unit}</span>
        </span>
      </div>
      <div style={{ background: '#21262d', borderRadius: 4, height: 6, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 4,
          width: `${pct}%`,
          background: over ? G.red : color,
          transition: 'width 0.3s ease',
        }} />
      </div>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState('diario')
  const [cat, setCat] = useState('')
  const [food, setFood] = useState('')
  const [wt, setWt] = useState('')
  const [cozido, setCozido] = useState(false)
  const [items, setItems] = useState([])
  const [perfil, setPerfil] = useState({
    peso: '', altura: '', idade: '', sexo: 'M',
    atividade: '1.55', objetivo: 'manutencao',
  })

  const cats = Object.keys(DB)
  const foods = cat ? DB[cat] : []
  const sel = foods.find(f => f.n === food)
  const ok = sel && wt && parseFloat(wt) > 0

  const add = () => {
    if (!ok) return
    const w = parseFloat(wt)
    const coeff = cozido ? (COEFF[cat] ?? 1) : 1
    const x = (w / 100) * coeff
    setItems(p => [...p, {
      id: Date.now(), name: food, cat, weight: w, cozido,
      kcal: R0(sel.k * x), prot: R1(sel.p * x),
      lip: R1(sel.l * x), carb: R1(sel.c * x), fib: R1(sel.f * x),
    }])
    setWt('')
  }

  const del = id => setItems(p => p.filter(i => i.id !== id))
  const reset = () => { if (window.confirm('Limpar todos os alimentos?')) setItems([]) }

  const tot = items.reduce(
    (a, i) => ({ kcal: a.kcal + i.kcal, prot: R1(a.prot + i.prot), lip: R1(a.lip + i.lip), carb: R1(a.carb + i.carb), fib: R1(a.fib + i.fib) }),
    { kcal: 0, prot: 0, lip: 0, carb: 0, fib: 0 }
  )

  // BMR (Mifflin-St Jeor)
  const { peso, altura, idade, sexo, atividade, objetivo } = perfil
  const bmrVal = (peso && altura && idade)
    ? (sexo === 'M'
        ? 10 * +peso + 6.25 * +altura - 5 * +idade + 5
        : 10 * +peso + 6.25 * +altura - 5 * +idade - 161)
    : null
  const tdee = bmrVal ? R0(bmrVal * parseFloat(atividade)) : null

  const metaKcal = tdee ? {
    manutencao: tdee,
    perda: R0(tdee * 0.8),
    massa: R0(tdee * 1.15),
  }[objetivo] : null

  const pesoN = parseFloat(peso) || 0
  const metaProt = metaKcal ? (objetivo === 'manutencao' ? R0(pesoN * 1.6) : R0(pesoN * 2.0)) : null
  const metaCarb = metaKcal ? (objetivo === 'manutencao' ? R0(metaKcal * 0.45 / 4) : objetivo === 'perda' ? R0(metaKcal * 0.35 / 4) : R0(metaKcal * 0.5 / 4)) : null
  const metaLip = metaKcal ? (objetivo === 'massa' ? R0(metaKcal * 0.25 / 9) : R0(metaKcal * 0.30 / 9)) : null
  const metaFib = objetivo === 'perda' ? 35 : 30

  const LBL = { fontSize: 11, color: G.muted, display: 'block', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }
  const INP = { width: '100%', background: G.inp, border: `1px solid ${G.inpBdr}`, borderRadius: 10, padding: '13px 14px', color: G.txt, fontSize: 16, outline: 'none', cursor: 'pointer', fontFamily: 'inherit' }
  const BTN = (active, color = G.grn) => ({
    flex: 1, padding: '10px', borderRadius: 10, fontFamily: 'inherit',
    fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'all 0.12s',
    border: active ? 'none' : `1px solid ${G.inpBdr}`,
    background: active ? color : G.inp, color: active ? '#0d1117' : G.muted,
  })

  const macros5 = [
    { l: 'kcal', v: tot.kcal, u: '', col: G.grn },
    { l: 'prot', v: tot.prot, u: 'g', col: G.blue },
    { l: 'carb', v: tot.carb, u: 'g', col: G.amber },
    { l: 'lip', v: tot.lip, u: 'g', col: G.purple },
    { l: 'fibras', v: tot.fib, u: 'g', col: G.teal },
  ]

  return (
    <div style={{ background: G.bg, minHeight: '100vh', color: G.txt, fontFamily: "'Outfit', system-ui, sans-serif", paddingBottom: 40 }}>

      {/* Header */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: G.grn, letterSpacing: '-0.02em' }}>Calorias</div>
        <div style={{ fontSize: 11, color: G.dim, marginTop: 2 }}>Valores arredondados para cima · Guia indicativo · Fonte: TACO / Ciqual ANSES</div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, margin: '12px 16px 0', background: G.card, borderRadius: 12, padding: 4, border: `1px solid ${G.border}` }}>
        {[['diario', '📋 Diário'], ['perfil', '👤 Perfil & Metas']].map(([t, label]) => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: '9px', borderRadius: 9, border: 'none',
            fontFamily: 'inherit', fontWeight: 600, fontSize: 13, cursor: 'pointer',
            background: tab === t ? G.grn : 'transparent',
            color: tab === t ? '#0d1117' : G.muted,
          }}>{label}</button>
        ))}
      </div>

      {tab === 'diario' && (
        <>
          {/* Totais 5 macros */}
          <div style={{ margin: '12px 16px 0', display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 6 }}>
            {macros5.map(({ l, v, u, col }) => (
              <div key={l} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 10, padding: '8px 4px', textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: G.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>{l}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: col, lineHeight: 1 }}>{v}{u}</div>
              </div>
            ))}
          </div>

          {/* Barras de progresso (apenas se perfil preenchido) */}
          {metaKcal && (
            <div style={{ margin: '10px 16px 0', background: G.card, borderRadius: 12, border: `1px solid ${G.border}`, padding: '12px 14px' }}>
              <div style={{ fontSize: 11, color: G.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                Progresso do dia — meta: {metaKcal} kcal
              </div>
              <ProgressBar label="Calorias" cur={tot.kcal} max={metaKcal} color={G.grn} unit=" kcal" />
              <ProgressBar label="Proteínas" cur={tot.prot} max={metaProt} color={G.blue} unit="g" />
              <ProgressBar label="Carboidratos" cur={tot.carb} max={metaCarb} color={G.amber} unit="g" />
              <ProgressBar label="Lipídios" cur={tot.lip} max={metaLip} color={G.purple} unit="g" />
              <ProgressBar label="Fibras" cur={tot.fib} max={metaFib} color={G.teal} unit="g" />
            </div>
          )}

          {/* Formulário de adição */}
          <div style={{ margin: '12px 16px 0', background: G.card, borderRadius: 14, border: `1px solid ${G.border}`, padding: 16 }}>
            <div style={{ marginBottom: 10 }}>
              <label style={LBL}>Categoria</label>
              <select value={cat} onChange={e => { setCat(e.target.value); setFood(''); setWt('') }} style={INP}>
                <option value=''>Escolha uma categoria…</option>
                {cats.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {cat && (
              <div style={{ marginBottom: 10 }}>
                <label style={LBL}>Alimento</label>
                <select value={food} onChange={e => setFood(e.target.value)} style={INP}>
                  <option value=''>Escolha um alimento…</option>
                  {foods.map(f => <option key={f.n} value={f.n}>{f.n}</option>)}
                </select>
              </div>
            )}

            {food && (
              <>
                <div style={{ marginBottom: 10 }}>
                  <label style={LBL}>Peso (g)</label>
                  <input
                    type='number' inputMode='decimal' value={wt}
                    onChange={e => setWt(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && add()}
                    placeholder='ex: 150'
                    style={{ ...INP, fontSize: 22, fontWeight: 700 }}
                  />
                </div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                  <button onClick={() => setCozido(false)} style={BTN(!cozido)}>Cru</button>
                  <button onClick={() => setCozido(true)} style={BTN(cozido)}>Cozido</button>
                </div>
              </>
            )}

            {sel && (
              <div style={{ marginBottom: 12, padding: '9px 10px', background: '#0d1117', borderRadius: 8, display: 'flex', gap: 4, alignItems: 'center' }}>
                <span style={{ fontSize: 10, color: G.dim, whiteSpace: 'nowrap', marginRight: 4 }}>/ 100g</span>
                {[{ l: 'kcal', v: sel.k, col: G.grn }, { l: 'prot', v: sel.p + 'g', col: G.blue }, { l: 'carb', v: sel.c + 'g', col: G.amber }, { l: 'lip', v: sel.l + 'g', col: G.purple }, { l: 'fib', v: sel.f + 'g', col: G.teal }].map(({ l, v, col }) => (
                  <div key={l} style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ fontSize: 9, color: G.muted, textTransform: 'uppercase' }}>{l}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: col }}>{v}</div>
                  </div>
                ))}
              </div>
            )}

            <button onClick={add} disabled={!ok} style={{
              width: '100%', padding: '14px', borderRadius: 10, border: 'none',
              fontFamily: 'inherit', fontWeight: 700, fontSize: 15, cursor: ok ? 'pointer' : 'not-allowed',
              background: ok ? G.grn : G.inp, color: ok ? '#0d1117' : G.muted,
            }}>+ Adicionar</button>
          </div>

          {/* Lista de alimentos */}
          <div style={{ margin: '12px 16px 0' }}>
            {items.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: 11, color: G.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {items.length} alimento{items.length > 1 ? 's' : ''}
                </span>
                <button onClick={reset} style={{ background: 'none', border: 'none', color: G.red, fontSize: 12, cursor: 'pointer', fontWeight: 600, fontFamily: 'inherit' }}>
                  Limpar tudo
                </button>
              </div>
            )}

            {items.map(item => (
              <div key={item.id} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: '12px 14px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: G.muted, marginTop: 2 }}>{item.weight}g · {item.cozido ? 'cozido' : 'cru'}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: G.grn }}>{item.kcal} kcal</span>
                    <span style={{ fontSize: 12, color: G.blue }}>P {item.prot}g</span>
                    <span style={{ fontSize: 12, color: G.amber }}>C {item.carb}g</span>
                    <span style={{ fontSize: 12, color: G.purple }}>L {item.lip}g</span>
                    <span style={{ fontSize: 12, color: G.teal }}>F {item.fib}g</span>
                  </div>
                </div>
                <button onClick={() => del(item.id)} style={{ background: '#21262d', border: 'none', borderRadius: 7, width: 30, height: 30, cursor: 'pointer', color: G.red, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>×</button>
              </div>
            ))}

            {items.length === 0 && (
              <div style={{ textAlign: 'center', padding: '36px 20px', color: G.dim, fontSize: 13 }}>
                Selecione uma categoria para começar
              </div>
            )}
          </div>
        </>
      )}

      {tab === 'perfil' && (
        <div style={{ margin: '12px 16px 0' }}>

          {/* Formulário perfil */}
          <div style={{ background: G.card, borderRadius: 14, border: `1px solid ${G.border}`, padding: 16, marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: G.txt, marginBottom: 14 }}>Seu perfil</div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 12 }}>
              {[
                { key: 'peso', label: 'Peso (kg)', placeholder: '70' },
                { key: 'altura', label: 'Altura (cm)', placeholder: '175' },
                { key: 'idade', label: 'Idade (anos)', placeholder: '30' },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label style={{ ...LBL }}>{label}</label>
                  <input
                    type='number' inputMode='decimal'
                    value={perfil[key]}
                    onChange={e => setPerfil(p => ({ ...p, [key]: e.target.value }))}
                    placeholder={placeholder}
                    style={{ ...INP, fontSize: 18, fontWeight: 700, padding: '10px 10px' }}
                  />
                </div>
              ))}
            </div>

            <label style={LBL}>Sexo</label>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <button onClick={() => setPerfil(p => ({ ...p, sexo: 'M' }))} style={BTN(perfil.sexo === 'M')}>Masculino</button>
              <button onClick={() => setPerfil(p => ({ ...p, sexo: 'F' }))} style={BTN(perfil.sexo === 'F')}>Feminino</button>
            </div>

            <label style={LBL}>Nível de atividade</label>
            <select value={perfil.atividade} onChange={e => setPerfil(p => ({ ...p, atividade: e.target.value }))} style={{ ...INP, marginBottom: 12 }}>
              {ATIV.map(a => <option key={a.val} value={a.val}>{a.label}</option>)}
            </select>

            <label style={LBL}>Objetivo</label>
            <div style={{ display: 'flex', gap: 6 }}>
              {[
                { k: 'manutencao', l: 'Manutenção' },
                { k: 'perda', l: 'Perda de peso' },
                { k: 'massa', l: 'Ganho de massa' },
              ].map(({ k, l }) => (
                <button key={k} onClick={() => setPerfil(p => ({ ...p, objetivo: k }))} style={{ ...BTN(perfil.objetivo === k), flex: 1, fontSize: 12, padding: '9px 4px' }}>{l}</button>
              ))}
            </div>
          </div>

          {/* Resultados BMR */}
          {bmrVal && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
                {[
                  { label: 'BMR (metabolismo basal)', value: R0(bmrVal), unit: 'kcal/dia', col: G.muted },
                  { label: 'TDEE (gasto total)', value: tdee, unit: 'kcal/dia', col: G.grn },
                ].map(({ label, value, unit, col }) => (
                  <div key={label} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: '12px 14px' }}>
                    <div style={{ fontSize: 10, color: G.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{label}</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: col, letterSpacing: '-0.02em', lineHeight: 1 }}>{value}</div>
                    <div style={{ fontSize: 11, color: G.dim, marginTop: 3 }}>{unit}</div>
                  </div>
                ))}
              </div>

              {metaKcal && (
                <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: '14px 16px' }}>
                  <div style={{ fontSize: 11, color: G.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
                    Metas diárias — {perfil.objetivo === 'manutencao' ? 'Manutenção' : perfil.objetivo === 'perda' ? 'Perda de peso' : 'Ganho de massa'}
                  </div>
                  {[
                    { label: 'Calorias', val: metaKcal, unit: 'kcal', col: G.grn },
                    { label: 'Proteínas', val: metaProt, unit: 'g', col: G.blue },
                    { label: 'Carboidratos', val: metaCarb, unit: 'g', col: G.amber },
                    { label: 'Lipídios', val: metaLip, unit: 'g', col: G.purple },
                    { label: 'Fibras', val: metaFib, unit: 'g', col: G.teal },
                  ].map(({ label, val, unit, col }) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 8, marginBottom: 8, borderBottom: `1px solid ${G.border}` }}>
                      <span style={{ fontSize: 13, color: G.muted }}>{label}</span>
                      <span style={{ fontSize: 16, fontWeight: 700, color: col }}>{val}{unit}</span>
                    </div>
                  ))}
                  <div style={{ fontSize: 11, color: G.dim, marginTop: 4 }}>
                    Método Mifflin-St Jeor · Proteínas {perfil.objetivo === 'manutencao' ? '1,6' : '2,0'}g/kg · Fibras {metaFib}g/dia
                  </div>
                </div>
              )}
            </>
          )}

          {!bmrVal && (
            <div style={{ textAlign: 'center', padding: '30px 20px', color: G.dim, fontSize: 13 }}>
              Preencha peso, altura e idade para calcular seu metabolismo
            </div>
          )}
        </div>
      )}
    </div>
  )
}
