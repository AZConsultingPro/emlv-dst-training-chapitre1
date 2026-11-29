const MODULES = [
  [
    "Lire les états financiers",
    4,
    1,
    2
  ],
  [
    "Construire les SIG",
    12,
    3,
    8
  ],
  [
    "Choisir le bon ratio",
    7,
    9,
    12
  ],
  [
    "Reconstituer la trésorerie",
    7,
    13,
    14
  ],
  [
    "Établir un diagnostic",
    5,
    15,
    15
  ],
  [
    "Proposer deux actions",
    5,
    16,
    16
  ]
];
const DOCUMENTS = [
  {
    "name": "Compte de résultat",
    "cols": [
      "N−1",
      "N"
    ],
    "note": "Deux exercices de douze mois, en k€, hors TVA. Traverse Cycles achète et revend des pièces de vélo. Le coût vendu intègre déjà les stocks. Aucun autre produit ni charge.",
    "rows": [
      [
        "Ventes de marchandises (chiffre d’affaires)",
        800,
        920
      ],
      [
        "Coût des marchandises vendues",
        480,
        575
      ],
      [
        "Charges externes",
        96,
        105
      ],
      [
        "Charges de personnel",
        136,
        156
      ],
      [
        "Impôts et taxes d’exploitation",
        8,
        10
      ],
      [
        "Dotations aux amortissements",
        24,
        28
      ],
      [
        "Produits financiers",
        2,
        3
      ],
      [
        "Charges financières (intérêts)",
        6,
        9
      ],
      [
        "Impôt sur les bénéfices",
        13,
        10
      ]
    ]
  },
  {
    "name": "Bilan",
    "cols": [
      "N−1",
      "N"
    ],
    "note": "Situation au 31 décembre, en k€. Les capitaux propres incluent le résultat de l’exercice.",
    "rows": [
      [
        "Immobilisations nettes",
        180,
        224
      ],
      [
        "Stocks",
        80,
        109
      ],
      [
        "Créances clients",
        74,
        99
      ],
      [
        "Disponibilités",
        66,
        47
      ],
      [
        "Total actif",
        400,
        479
      ],
      [
        "Capitaux propres",
        220,
        244
      ],
      [
        "Emprunts bancaires",
        98,
        137
      ],
      [
        "Dettes fournisseurs",
        68,
        82
      ],
      [
        "Dettes fiscales et sociales",
        14,
        16
      ],
      [
        "Total passif",
        400,
        479
      ]
    ]
  },
  {
    "name": "Annexe des flux",
    "cols": [
      "N"
    ],
    "note": "Montants en k€, affichés en valeur absolue. Intérêts et impôt sont classés en exploitation. Seuls les amortissements sont non décaissés. Aucune cession ni augmentation de capital.",
    "rows": [
      [
        "Acquisitions d’immobilisations payées",
        72
      ],
      [
        "Nouveaux emprunts encaissés",
        55
      ],
      [
        "Capital remboursé",
        16
      ],
      [
        "Dividendes payés",
        6
      ]
    ]
  }
];
