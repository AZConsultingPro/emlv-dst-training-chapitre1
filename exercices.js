const QUESTIONS = [
  {
    "id": 1,
    "title": "Repérer une vente à crédit",
    "prompt": "Un atelier a reçu ses pièces et paiera le mois prochain. Quel poste représente le montant encore dû par les clients à la clôture N ? Ouvrez les documents et sélectionnez la cellule correspondante.",
    "docs": [
      1
    ],
    "answer": [
      "1-2-2"
    ],
    "type": "cell",
    "unit": "k€",
    "time": 2
  },
  {
    "id": 2,
    "title": "Mesurer le mouvement du stock",
    "prompt": "De combien le stock a-t-il varié entre les deux clôtures ? Sélectionnez les deux cellules, puis saisissez l’écart signé.",
    "docs": [
      1
    ],
    "answer": [
      29
    ],
    "type": "stock",
    "unit": "k€",
    "time": 2
  },
  {
    "id": 3,
    "title": "Isoler la marge commerciale",
    "prompt": "Sur les ventes de N, combien reste-t-il après le coût des pièces revendues ?",
    "docs": [
      0
    ],
    "answer": [
      345
    ],
    "type": "number",
    "unit": "k€",
    "time": 2
  },
  {
    "id": 4,
    "title": "Retrouver la valeur ajoutée",
    "prompt": "Quelle richesse Traverse Cycles crée-t-elle en N après les services achetés à des tiers ?",
    "docs": [
      0
    ],
    "answer": [
      240
    ],
    "type": "number",
    "unit": "k€",
    "time": 2
  },
  {
    "id": 5,
    "title": "Passer de la VA à l’EBE",
    "prompt": "Choisissez les deux postes à déduire de la valeur ajoutée, puis calculez l’EBE de N.",
    "docs": [
      0
    ],
    "answer": [
      74
    ],
    "type": "multi",
    "unit": "k€",
    "time": 2
  },
  {
    "id": 6,
    "title": "Tenir compte de l’usure",
    "prompt": "Quel est le résultat d’exploitation N une fois l’utilisation des équipements prise en compte ?",
    "docs": [
      0
    ],
    "answer": [
      46
    ],
    "type": "number",
    "unit": "k€",
    "time": 2
  },
  {
    "id": 7,
    "title": "Intégrer le financement",
    "prompt": "Calculez le RCAI de N en tenant compte des deux lignes financières.",
    "docs": [
      0
    ],
    "answer": [
      40
    ],
    "type": "number",
    "unit": "k€",
    "time": 2
  },
  {
    "id": 8,
    "title": "Aboutir au résultat net",
    "prompt": "Quel bénéfice reste-t-il en N après l’impôt sur les bénéfices ?",
    "docs": [
      0
    ],
    "answer": [
      30
    ],
    "type": "number",
    "unit": "k€",
    "time": 2
  },
  {
    "id": 9,
    "title": "Mesurer la croissance des ventes",
    "prompt": "De quel pourcentage le chiffre d’affaires a-t-il augmenté entre N−1 et N ?",
    "docs": [
      0
    ],
    "answer": [
      15
    ],
    "type": "number",
    "unit": "%",
    "time": 2
  },
  {
    "id": 10,
    "title": "Rapporter la marge aux ventes",
    "prompt": "Pour 100 € de marchandises vendues en N, combien d’euros de marge commerciale restent disponibles ? Répondez en %.",
    "docs": [
      0
    ],
    "answer": [
      37.5
    ],
    "type": "number",
    "unit": "%",
    "time": 2
  },
  {
    "id": 11,
    "title": "Lire la marge nette",
    "prompt": "Combien de bénéfice net l’entreprise conserve-t-elle pour 100 € de chiffre d’affaires en N ? Répondez en %.",
    "docs": [
      0
    ],
    "answer": [
      3.260869565217391
    ],
    "type": "number",
    "unit": "%",
    "time": 1.5
  },
  {
    "id": 12,
    "title": "Peser les charges de personnel",
    "prompt": "Quel pourcentage du chiffre d’affaires N finance les charges de personnel ?",
    "docs": [
      0
    ],
    "answer": [
      16.956521739130434
    ],
    "type": "number",
    "unit": "%",
    "time": 1.5
  },
  {
    "id": 13,
    "title": "Passer du résultat au flux",
    "prompt": "Calculez le flux de trésorerie d’exploitation N. Tenez compte des deux dates du bilan.",
    "docs": [
      0,
      1
    ],
    "answer": [
      20
    ],
    "type": "number",
    "unit": "k€",
    "time": 4
  },
  {
    "id": 14,
    "title": "Réconcilier la trésorerie finale",
    "prompt": "Reconstituez les deux flux manquants, puis la trésorerie finale. Indiquez le signe de chaque flux.",
    "docs": [
      1,
      2
    ],
    "answer": [
      -72,
      33,
      47
    ],
    "type": "bridge",
    "unit": "k€",
    "time": 3
  },
  {
    "id": 15,
    "title": "Construire un diagnostic",
    "prompt": "Classez les cinq phrases, puis rédigez votre diagnostic court avec trois constats chiffrés, une hypothèse et deux vérifications.",
    "docs": [
      0,
      1,
      2
    ],
    "answer": [],
    "type": "diagnostic",
    "unit": "k€",
    "time": 5
  },
  {
    "id": 16,
    "title": "Passer du diagnostic à l’action",
    "prompt": "Proposez deux actions distinctes pour Traverse Cycles. Pour chacune, reliez un chiffre au mécanisme attendu, au coût ou à la condition de réussite, puis à un indicateur.",
    "docs": [
      0,
      1,
      2
    ],
    "answer": [],
    "type": "actions",
    "unit": "k€",
    "time": 5
  }
];
