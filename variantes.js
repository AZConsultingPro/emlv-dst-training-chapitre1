const EXTRA = {
  "variant": {
    "2": [
      "Stock initial 53 k€, stock final 46 k€. Variation au bilan ?",
      -7,
      "46 − 53 = −7 k€"
    ],
    "3": [
      "Ventes 470 k€, coût vendu 315 k€. Quelle marge commerciale ?",
      155,
      "470 − 315 = 155 k€"
    ],
    "4": [
      "Marge commerciale 180 k€, charges externes 43 k€. Quelle VA ?",
      137,
      "180 − 43 = 137 k€"
    ],
    "5": [
      "VA 118 k€, personnel 72 k€, taxes d’exploitation 8 k€. Quel EBE ?",
      38,
      "118 − 72 − 8 = 38 k€"
    ],
    "6": [
      "EBE 61 k€, dotations 19 k€. Quel résultat d’exploitation ?",
      42,
      "61 − 19 = 42 k€"
    ],
    "7": [
      "Résultat d’exploitation 43 k€, produits financiers 4 k€, intérêts 8 k€. Quel RCAI ?",
      39,
      "43 + 4 − 8 = 39 k€"
    ],
    "8": [
      "RCAI 53 k€, impôt 14 k€, aucun autre poste. Quel résultat net ?",
      39,
      "53 − 14 = 39 k€"
    ],
    "9": [
      "Ventes de 250 puis 230 k€. Quel taux d’évolution signé ?",
      -8,
      "(230 − 250) / 250 × 100 = −8 %"
    ],
    "10": [
      "Ventes 400 k€, coût vendu 270 k€. Quel taux de marque ?",
      32.5,
      "(400 − 270) / 400 × 100 = 32,5 %"
    ],
    "11": [
      "CA 500 k€, résultat net 22 k€. Quelle marge nette ?",
      4.4,
      "22 / 500 × 100 = 4,4 %"
    ],
    "12": [
      "CA 640 k€, personnel 96 k€. Quel poids du personnel ?",
      15,
      "96 / 640 × 100 = 15 %"
    ],
    "13": [
      "RN 22 k€, amortissements 10 k€, hausse du BFR de 8 k€. Quel flux d’exploitation ?",
      24,
      "22 + 10 − 8 = 24 k€"
    ],
    "14": [
      "Ouverture 40 k€, exploitation +18, investissement −32, financement +7 k€. Quelle trésorerie finale ?",
      33,
      "40 + 18 − 32 + 7 = 33 k€"
    ]
  },
  "models": {
    "RH": [
      "Les créances passent de 74 à 99 k€. Former un binôme vente-comptabilité au traitement des litiges raccourcirait le délai de paiement et libérerait de la trésorerie. Prévoir deux demi-journées de formation. Suivre chaque mois le délai médian de résolution.",
      "Le taux de marque passe de 40 % à 37,5 %. Former les vendeurs à justifier les prix pourrait limiter les remises et préserver la marge. Tester sur une famille de pièces pendant un mois. Suivre le taux de marque et le taux de commandes acceptées."
    ],
    "SI": [
      "Les créances passent de 74 à 99 k€. Déclencher une relance après l’échéance pourrait accélérer les encaissements. Fiabiliser les dates et exclure les litiges avant le test. Suivre chaque mois la part des factures échues impayées.",
      "Le stock passe de 80 à 109 k€. Paramétrer des seuils de commande selon la rotation des stocks pourrait libérer de la trésorerie. Tester d’abord les références à demande stable. Suivre le stock moyen et les ruptures de stock chaque semaine."
    ]
  },
  "classify": [
    [
      "Le chiffre d’affaires augmente de 15 %.",
      "Constat chiffré"
    ],
    [
      "Le bénéfice se transforme seulement en partie en trésorerie d’exploitation.",
      "Interprétation"
    ],
    [
      "Les conditions de paiement accordées pourraient avoir changé.",
      "Hypothèse"
    ],
    [
      "Tous les clients règlent désormais en retard.",
      "Affirmation non démontrée"
    ],
    [
      "Consulter l’ancienneté des factures non réglées à la clôture.",
      "Information à vérifier"
    ]
  ],
  "sheets": [
    "",
    "",
    "=109-80",
    "=920-575",
    "=345-105",
    "=240-156-10",
    "=74-28",
    "=46+3-9",
    "=40-10",
    "=(920-800)/800",
    "=345/920",
    "=30/920",
    "=156/920",
    "=30+28-(109-80)-(99-74)+(82-68)+(16-14)",
    "=66+20-72+55-16-6"
  ]
};
EXTRA.microHints = {
  2:["Identifiez à quelle date le magasin possédait le plus de stock.","Partez de 46 et retranchez le montant au début de l’exercice."],
  3:["Séparez le prix facturé du coût supporté pour les articles déjà vendus.","Le montant le plus élevé correspond aux ventes. Déduisez le coût vendu."],
  4:["Le commerce crée ce qui reste après paiement des services extérieurs.","La marge est déjà calculée. Retirez uniquement les 43 k€ de services."],
  5:["L’EBE se situe après la rémunération du travail et les taxes d’exploitation.","Déduisez les 72 k€ de personnel de la VA, puis traitez les taxes."],
  6:["L’utilisation d’un équipement réduit le résultat même sans paiement immédiat.","La dotation annuelle vient en déduction de l’excédent brut."],
  7:["Les placements rapportent, les emprunts coûtent.","Rattachez au résultat d’exploitation la différence entre 4 et 8."],
  8:["Cherchez la part du résultat disponible après le prélèvement sur les bénéfices.","Le RCAI est votre point de départ. Identifiez la seule charge restante."],
  9:["Une baisse doit produire un taux signé négatif.","Calculez la baisse en k€, puis comparez-la à 250."],
  10:["Identifiez ce qu’il reste des ventes après le coût des pièces.","Calculez la marge, puis rapportez-la à la somme facturée."],
  11:["Cherchez ce qui reste après toutes les charges pour 100 € vendus.","Placez les 22 k€ au numérateur et exprimez le quotient en pourcentage."],
  12:["Le chiffre d’affaires représente ici la base de 100 €.","Comparez le coût du travail aux 640 k€ facturés."],
  13:["Une charge non décaissée et un besoin de financement accru ont des effets opposés.","Réintégrez 10 au résultat, puis déduisez le besoin supplémentaire."],
  14:["Une position finale combine un solde initial et les mouvements de la période.","Additionnez les trois flux avec leurs signes avant de les rattacher aux 40 k€ de départ."]
};
const MICRO_READ = {
  2:"le stock diminue de 7 k€ entre les deux dates",
  3:"155 k€ restent pour financer les charges autres que le coût vendu",
  4:"l’entreprise crée 137 k€ après consommation de services achetés",
  5:"l’activité dégage 38 k€ avant l’usure des biens et le financement",
  6:"42 k€ subsistent après la prise en compte de l’utilisation du matériel",
  7:"le solde financier de −4 k€ ramène le résultat courant à 39 k€",
  8:"l’entreprise dégage un bénéfice comptable de 39 k€",
  9:"les ventes reculent de 8 % par rapport à la première période",
  10:"pour 100 € de ventes, il reste 32,50 € après le coût des marchandises vendues",
  11:"l’entreprise conserve 4,40 € de bénéfice pour 100 € de ventes",
  12:"15 € sur 100 € de ventes couvrent le coût du personnel",
  13:"l’activité apporte 24 k€ après financement de la hausse du BFR",
  14:"la trésorerie diminue de 7 k€ et atteint 33 k€"
};
