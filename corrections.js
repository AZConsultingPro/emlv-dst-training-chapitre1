const SOLUTIONS = [
  {
    "source": "Bilan, actif, colonne N",
    "formula": "Une facture livrée et non réglée donne une créance client. La vente figure aussi parmi les produits de l’année.",
    "steps": "Créances clients en N = 99 k€ pour l’ensemble de la clientèle.",
    "error": "Les disponibilités sont déjà encaissées. Les stocks sont encore à vendre. Une dette fournisseur est une somme due par Traverse Cycles.",
    "interpret": "99 k€ restent à encaisser."
  },
  {
    "source": "Bilan · stocks N−1 et N",
    "formula": "Variation du stock au bilan = stock final − stock initial",
    "steps": "109 − 80 = +29 k€",
    "error": "Inverser les dates donne le signe du déstockage. Ne rajoutez pas cette variation au coût vendu déjà ajusté. Une hausse mobilise des ressources. L’écart de deux stocks ne donne ni les ventes de l’année ni le bénéfice. Une libération de liquidités correspondrait, toutes choses égales par ailleurs, à une baisse de stock.",
    "interpret": "29 k€ supplémentaires sont immobilisés en marchandises."
  },
  {
    "source": "Compte de résultat · ventes et coût vendu N",
    "formula": "Marge commerciale = ventes de marchandises − coût des marchandises vendues",
    "steps": "920 − 575 = 345 k€",
    "error": "Déduire à nouveau la variation des stocks compterait deux fois son effet.",
    "interpret": "345 k€ restent pour couvrir les autres charges."
  },
  {
    "source": "Compte de résultat · marge commerciale Q3 et charges externes N",
    "formula": "Valeur ajoutée = marge commerciale − charges externes, dans ce commerce sans production",
    "steps": "345 − 105 = 240 k€",
    "error": "Déduire les salaires ici anticiperait l’étape de l’EBE.",
    "interpret": "L’entreprise crée 240 k€ à répartir entre les parties prenantes."
  },
  {
    "source": "Compte de résultat · VA Q4, personnel et taxes d’exploitation N",
    "formula": "EBE = valeur ajoutée − charges de personnel − impôts et taxes d’exploitation (aucune subvention ici)",
    "steps": "240 − 156 = 84, puis 84 − 10 = 74 k€",
    "error": "Les dotations mesurent l’usure et sont déduites ensuite. Les intérêts rémunèrent les prêteurs et relèvent du résultat financier.",
    "interpret": "L’exploitation dégage un excédent brut de 74 k€."
  },
  {
    "source": "Compte de résultat · EBE Q5 et dotations N",
    "formula": "Résultat d’exploitation = EBE − dotations aux amortissements dans ce cas",
    "steps": "74 − 28 = 46 k€",
    "error": "Retirer les 72 k€ investis reviendrait à imputer tout l’achat à l’année.",
    "interpret": "Après usure des biens, l’activité dégage 46 k€."
  },
  {
    "source": "Compte de résultat · résultat d’exploitation Q6, produits et charges financiers N",
    "formula": "RCAI = résultat d’exploitation + produits financiers − charges financières",
    "steps": "3 − 9 = −6, puis 46 − 6 = 40 k€",
    "error": "Ajouter les intérêts payés gonflerait le résultat.",
    "interpret": "Le financement réduit le résultat courant de 6 k€ avant impôt."
  },
  {
    "source": "Compte de résultat · RCAI Q7 et impôt N",
    "formula": "Résultat net = RCAI − impôt sur les bénéfices dans ce cas",
    "steps": "40 − 10 = 30 k€",
    "error": "Les dividendes affectent les capitaux propres et la trésorerie lors de la distribution. Ils ne sont pas une charge de l’exercice.",
    "interpret": "30 k€ de bénéfice comptable sont dégagés en N."
  },
  {
    "source": "Compte de résultat · ventes N−1 et N",
    "formula": "Taux d’évolution = (CA final − CA initial) / CA initial × 100",
    "steps": "920 − 800 = 120, puis 120 / 800 × 100 = 15 %",
    "error": "Diviser par 920 prend l’année d’arrivée pour référence.",
    "interpret": "Les ventes de N dépassent de 15 % celles de N−1."
  },
  {
    "source": "Compte de résultat · marge commerciale Q3 et ventes N",
    "formula": "Taux de marque = marge commerciale / ventes de marchandises × 100",
    "steps": "345 / 920 = 0,375, soit 37,5 %",
    "error": "Diviser par 575 donnerait le taux de marge sur coût d’achat. Coût vendu / ventes mesure le poids du coût vendu. Résultat net / ventes donne la marge nette.",
    "interpret": "Pour 100 € vendus, 37,50 € restent après le coût des pièces."
  },
  {
    "source": "Compte de résultat · résultat net Q8 et CA N",
    "formula": "Marge nette = résultat net / chiffre d’affaires × 100",
    "steps": "30 / 920 × 100 ≈ 3,26 %, soit 3,3 % à une décimale",
    "error": "Utiliser l’EBE donnerait une marge avant amortissements, intérêts et impôt.",
    "interpret": "Il reste environ 3,26 € de bénéfice pour 100 € de ventes."
  },
  {
    "source": "Compte de résultat · charges de personnel et ventes N",
    "formula": "Poids des charges de personnel = charges de personnel / CA × 100",
    "steps": "156 / 920 × 100 ≈ 16,96 %, soit 17,0 % à une décimale",
    "error": "Comparer les charges de personnel à la valeur ajoutée répond à une autre question.",
    "interpret": "Près de 17 € sur 100 € de ventes couvrent le personnel. Ce ratio seul ne démontre aucun sureffectif."
  },
  {
    "source": "Compte de résultat et bilan · RN Q8, dotations, stocks, créances et dettes du cycle",
    "formula": "Flux d’exploitation = RN + amortissements − Δstocks − Δcréances + Δdettes fournisseurs + Δdettes fiscales et sociales",
    "steps": "Δstocks = 29, Δcréances = 25, Δfournisseurs = 14, Δdettes fiscales et sociales = 2. BFR supplémentaire = 29 + 25 − 14 − 2 = 38. Flux = 30 + 28 − 38 = 20 k€",
    "error": "Ajouter une hausse de créances reviendrait à compter une vente encore impayée comme encaissée.",
    "interpret": "L’activité apporte 20 k€ de trésorerie sur l’exercice."
  },
  {
    "source": "Annexe des flux, bilan d’ouverture et flux d’exploitation Q13",
    "formula": "Trésorerie finale = trésorerie initiale + flux d’exploitation + flux d’investissement + flux de financement",
    "steps": "Investissement = −72. Financement = +55 − 16 − 6 = +33. Variation = 20 − 72 + 33 = −19. Clôture = 66 − 19 = 47 k€",
    "error": "La valeur lue au bilan sert au contrôle. L’emprunt reçu augmente la trésorerie, son remboursement et les dividendes la diminuent.",
    "interpret": "Malgré un flux d’exploitation positif, la trésorerie passe de 66 à 47 k€."
  },
  {
    "source": "Compte de résultat, bilan et annexe",
    "formula": "Trois constats → une interprétation → une hypothèse → deux vérifications",
    "steps": "Les ventes progressent de 15 %, tandis que le résultat net passe de 39 à 30 k€. Le taux de marque recule de 40 % à 37,5 %. Les créances augmentent de 74 à 99 k€ et la trésorerie baisse de 66 à 47 k€. Une part accrue de ventes à paiement différé pourrait expliquer une partie de la tension. Vérifions les échéances contractuelles et l’ancienneté des factures ouvertes.",
    "error": "Affirmer que les clients paient en retard demanderait de comparer les dates de règlement aux échéances. Pour 150 à 220 mots, consacrez un paragraphe à l’activité, un au passage du résultat au cash et un aux limites de votre hypothèse.",
    "interpret": "Critères : trois faits exacts reliant au moins deux documents, distinction fait/cause, deux contrôles précis."
  },
  {
    "source": "Diagnostic Q15 et documents financiers",
    "formula": "Constat chiffré → action → mécanisme financier → condition ou coût → indicateur",
    "steps": "Voir les deux exemples de la spécialité.",
    "error": "Évitez les économies annoncées sans mécanisme causal ni coût de mise en œuvre.",
    "interpret": "Critères : deux leviers distincts, deux chiffres exacts, un mécanisme plausible, une condition et un indicateur mesurable pour chacun."
  }
];
