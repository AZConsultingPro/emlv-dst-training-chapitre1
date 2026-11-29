const GLOSSARY = [
  [
    "Créances clients",
    "créance client,créances,créance,créances commerciales",
    "Droit de recevoir l’argent d’une vente déjà réalisée à crédit.",
    "Situer l’argent encore attendu des clients.",
    "Une facture de 600 € livrée et payable dans un mois crée une créance de 600 €."
  ],
  [
    "Bilan",
    "bilans,bilan d’ouverture",
    "Photographie de ce que l’entreprise détient et de ce qui le finance à une date donnée.",
    "Retrouver un montant à la clôture ou comparer deux dates.",
    "Total actif = total passif."
  ],
  [
    "Compte de résultat",
    "comptes de résultat",
    "État qui rapproche les produits et les charges d’une période.",
    "Mesurer la performance de l’exercice.",
    "Résultat = produits − charges."
  ],
  [
    "États financiers",
    "état financier",
    "Documents décrivant le patrimoine, le résultat et les mouvements de trésorerie.",
    "Croiser la situation à une date et l’activité sur une période.",
    ""
  ],
  [
    "Actif",
    "actifs,total actif",
    "Ressources contrôlées par l’entreprise.",
    "Localiser les biens et droits.",
    "Un stock ou une facture à encaisser est un actif."
  ],
  [
    "Passif",
    "total passif",
    "Côté du bilan qui décrit l’origine des financements.",
    "Identifier ce qui finance les actifs.",
    "Capitaux propres et dettes figurent au passif."
  ],
  [
    "Disponibilités",
    "trésorerie finale,trésorerie initiale,trésorerie d’ouverture,trésorerie de clôture,trésorerie,cash",
    "Argent mobilisable immédiatement. Dans ce cas, la trésorerie correspond aux disponibilités.",
    "Contrôler les encaissements et les paiements possibles.",
    "Un solde positif en banque est disponible."
  ],
  [
    "Stock",
    "stocks",
    "Marchandises détenues en vue de leur revente dans ce cas.",
    "Mesurer l’argent engagé dans les pièces encore en magasin.",
    ""
  ],
  [
    "Variation du stock",
    "variation des stocks,variation de stocks,Δstocks",
    "Différence de valeur du stock entre deux dates, dans la convention du bilan.",
    "Mesurer un stockage ou un déstockage.",
    "Stock final − stock initial."
  ],
  [
    "Déstockage",
    "stockage",
    "Le déstockage correspond à une baisse des quantités ou de la valeur stockées. Le stockage les augmente.",
    "Comprendre le sens d’une variation de stock.",
    ""
  ],
  [
    "Chiffre d’affaires",
    "CA,ventes de marchandises,ventes",
    "Montant hors taxes des ventes réalisées dans l’exercice.",
    "Mesurer le niveau d’activité et servir de base aux ratios.",
    "Dans ce commerce, tout le CA provient de la revente de pièces."
  ],
  [
    "Coût des marchandises vendues",
    "coût vendu,coût d’achat des marchandises vendues",
    "Coût des seules marchandises revendues pendant la période.",
    "Calculer la marge sans déduire deux fois la variation des stocks.",
    "Stock initial + achats − stock final."
  ],
  [
    "Marge commerciale",
    "MC",
    "Écart entre les ventes de marchandises et leur coût d’achat vendu.",
    "Évaluer ce que l’achat-revente apporte avant les autres frais.",
    "Ventes de marchandises − coût des marchandises vendues."
  ],
  [
    "Valeur ajoutée",
    "VA",
    "Richesse créée après les consommations en provenance de tiers.",
    "Mesurer la contribution propre de l’entreprise.",
    "Dans ce cas commercial, marge commerciale − charges externes."
  ],
  [
    "Charges externes",
    "services extérieurs",
    "Services et fournitures achetés à des tiers pour fonctionner.",
    "Distinguer ce qui est produit en interne de ce qui est acheté.",
    "Loyer, transport, maintenance."
  ],
  [
    "Charges de personnel",
    "salaires,cotisations sociales,personnel",
    "Rémunérations et cotisations patronales rattachées à l’exercice.",
    "Mesurer le coût du travail.",
    "Un salaire brut et ses cotisations patronales entrent dans ce poste."
  ],
  [
    "Impôts et taxes d’exploitation",
    "taxes d’exploitation,prélèvements liés à l’exploitation",
    "Prélèvements liés à l’activité, indépendants de l’impôt sur le bénéfice.",
    "Passer de la valeur ajoutée à l’EBE.",
    ""
  ],
  [
    "Excédent brut d’exploitation",
    "EBE,excédent brut",
    "Ressource tirée de l’exploitation avant amortissements, éléments financiers et impôt sur le bénéfice.",
    "Examiner la performance opérationnelle brute.",
    "VA + subventions d’exploitation − personnel − taxes d’exploitation."
  ],
  [
    "Dotations aux amortissements",
    "dotations,amortissements,amortissement",
    "Charge qui répartit le montant amortissable d’un bien sur sa durée d’utilisation.",
    "Passer de l’EBE au résultat d’exploitation, puis expliquer le flux.",
    "Une machine de 12 k€ amortie sur 3 ans sans valeur résiduelle coûte 4 k€ par an en linéaire."
  ],
  [
    "Résultat d’exploitation",
    "RE,REX",
    "Solde des produits et charges liés à l’activité habituelle, avant financement.",
    "Mesurer la performance après prise en compte de l’usage des biens.",
    "Ici, EBE − dotations."
  ],
  [
    "Produits financiers",
    "produit financier,revenu financier",
    "Revenus issus d’activités financières.",
    "Calculer la contribution financière au résultat.",
    "Intérêts perçus sur un placement."
  ],
  [
    "Charges financières",
    "intérêts,charges financiers",
    "Coûts liés notamment aux emprunts.",
    "Mesurer la charge du financement.",
    "Les intérêts payés sont une charge, le capital remboursé réduit une dette."
  ],
  [
    "Résultat financier",
    "RF",
    "Différence entre les produits et charges financiers.",
    "Relier résultat d’exploitation et RCAI.",
    "Produits financiers − charges financières."
  ],
  [
    "Résultat courant avant impôts",
    "RCAI,résultat courant",
    "Résultat des activités courantes intégrant exploitation et financement.",
    "Isoler la performance courante avant impôt.",
    "Résultat d’exploitation + résultat financier."
  ],
  [
    "Impôt sur les bénéfices",
    "impôt sur le bénéfice,impôt",
    "Impôt dû à raison du bénéfice imposable.",
    "Passer du résultat avant impôt au résultat net.",
    ""
  ],
  [
    "Résultat net",
    "RN,bénéfice net,bénéfice comptable,bénéfice,perte",
    "Solde final de tous les produits et charges de la période.",
    "Mesurer le bénéfice ou la perte comptable.",
    "Dans le cas étudié, RCAI − impôt."
  ],
  [
    "Soldes intermédiaires de gestion",
    "SIG",
    "Étapes successives de formation du résultat.",
    "Repérer à quel niveau une variation de performance apparaît.",
    "Marge commerciale, valeur ajoutée et EBE sont trois SIG."
  ],
  [
    "Ratio financier",
    "ratios financiers,ratio,ratios",
    "Rapport entre deux grandeurs choisies pour répondre à une question.",
    "Comparer des entreprises ou des périodes sur une même base.",
    ""
  ],
  [
    "Taux d’évolution",
    "taux de variation,croissance des ventes",
    "Variation relative à la valeur de départ.",
    "Exprimer une croissance en pourcentage.",
    "(Valeur finale − valeur initiale) / valeur initiale × 100."
  ],
  [
    "Taux de marque",
    "marge commerciale rapportée aux ventes",
    "Part des ventes qui reste après le coût des marchandises vendues.",
    "Lire la marge commerciale pour 100 € vendus.",
    "Marge commerciale / ventes de marchandises × 100."
  ],
  [
    "Taux de marge",
    "taux de marge sur coût d’achat",
    "Marge commerciale rapportée au coût des marchandises vendues.",
    "Mesurer la marge pour 100 € d’achat revendu.",
    "Marge commerciale / coût vendu × 100."
  ],
  [
    "Marge nette",
    "",
    "Part du chiffre d’affaires conservée en résultat net.",
    "Mesurer le bénéfice pour 100 € de ventes.",
    "Résultat net / chiffre d’affaires × 100."
  ],
  [
    "Poids des charges de personnel",
    "poids du personnel",
    "Part du chiffre d’affaires absorbée par les charges de personnel.",
    "Suivre la structure des charges.",
    "Charges de personnel / CA × 100."
  ],
  [
    "Numérateur",
    "",
    "Terme situé au-dessus de la barre de fraction.",
    "Identifier la grandeur que l’on veut rapporter à une base.",
    "Dans 12 / 80, le numérateur vaut 12."
  ],
  [
    "Dénominateur",
    "",
    "Terme situé sous la barre de fraction.",
    "Choisir la bonne base de comparaison.",
    "Dans 12 / 80, la base vaut 80."
  ],
  [
    "Immobilisations nettes",
    "immobilisations,immobilisation",
    "Biens durables inscrits à l’actif pour leur valeur comptable après amortissements et dépréciations.",
    "Mesurer le patrimoine utilisé sur plusieurs exercices.",
    "Un entrepôt ou du matériel de manutention."
  ],
  [
    "Capitaux propres",
    "",
    "Ressources apportées par les associés ou accumulées dans l’entreprise.",
    "Suivre notamment l’effet du bénéfice et des distributions.",
    "Ici, capitaux propres finaux = initiaux + RN − dividendes."
  ],
  [
    "Emprunts bancaires",
    "emprunt,emprunts,nouveaux emprunts encaissés",
    "Sommes empruntées et restant à rembourser lorsqu’elles figurent au bilan.",
    "Suivre le financement par la dette.",
    ""
  ],
  [
    "Capital remboursé",
    "remboursement",
    "Fraction du principal d’un emprunt remboursée au prêteur.",
    "Identifier une sortie de financement.",
    ""
  ],
  [
    "Dividendes payés",
    "dividendes,distribution",
    "Bénéfices distribués aux associés.",
    "Identifier une sortie de financement et une baisse des capitaux propres.",
    ""
  ],
  [
    "Dettes fournisseurs",
    "dette fournisseur,Δfournisseurs",
    "Achats déjà réalisés restant à payer aux fournisseurs.",
    "Expliquer un décalage de paiement du cycle d’exploitation.",
    ""
  ],
  [
    "Dettes fiscales et sociales",
    "dettes du cycle,Δdettes fiscales et sociales",
    "Impôts et cotisations dus et encore à payer à la clôture.",
    "Ajuster le flux lorsque les charges et leurs paiements diffèrent.",
    ""
  ],
  [
    "Besoin en fonds de roulement",
    "BFR",
    "Financement immobilisé dans le cycle d’exploitation.",
    "Relier stock, crédit client et crédit fournisseur au cash.",
    "Ici, stocks + créances clients − dettes fournisseurs − dettes fiscales et sociales."
  ],
  [
    "Flux de trésorerie d’exploitation",
    "flux d’exploitation,CFO,flux net d’exploitation",
    "Argent effectivement généré ou consommé par l’activité courante.",
    "Évaluer sa capacité à financer les autres besoins.",
    "Ici, résultat net + amortissements − variation du BFR."
  ],
  [
    "Flux d’investissement",
    "flux de trésorerie d’investissement,investissement,acquisitions d’immobilisations payées",
    "Encaissements et décaissements liés aux biens durables.",
    "Isoler l’effet de l’équipement sur la trésorerie.",
    "Une acquisition payée est une sortie."
  ],
  [
    "Flux de financement",
    "financement,flux net de financement",
    "Encaissements et décaissements liés aux prêteurs et associés.",
    "Expliquer comment les ressources externes et distributions changent la trésorerie.",
    "Emprunts reçus − capital remboursé − dividendes dans ce cas."
  ],
  [
    "Flux de trésorerie",
    "tableau des flux,annexe des flux,flux",
    "Mouvement d’argent sur une période. Le tableau des flux regroupe exploitation, investissement et financement.",
    "Expliquer la variation entre deux soldes de trésorerie.",
    ""
  ],
  [
    "Cycle d’exploitation",
    "cycle",
    "Enchaînement des achats, du stockage, des ventes et des règlements.",
    "Identifier les décalages entre activité et mouvements d’argent.",
    ""
  ],
  [
    "Décaissement",
    "décaissements,décaissé,décaissés",
    "Sortie effective d’argent.",
    "Distinguer le paiement d’une charge comptabilisée.",
    ""
  ],
  [
    "Encaissement",
    "encaissements,encaissé,encaissés",
    "Entrée effective d’argent.",
    "Distinguer un paiement reçu d’une vente à crédit.",
    ""
  ],
  [
    "Diagnostic financier",
    "diagnostic",
    "Analyse argumentée mobilisant plusieurs documents pour apprécier une situation.",
    "Relier faits, interprétation et limites de l’information.",
    ""
  ],
  [
    "Constat chiffré",
    "constats chiffrés,constat,constats",
    "Fait vérifiable dans les données, avec période et unité.",
    "Donner une base vérifiable à l’analyse.",
    ""
  ],
  [
    "Interprétation",
    "interpréter",
    "Sens que l’on donne à un fait en le reliant à d’autres données.",
    "Expliquer la portée d’un résultat.",
    ""
  ],
  [
    "Hypothèse",
    "hypothèses",
    "Explication plausible restant à tester.",
    "Éviter de transformer une corrélation en cause établie.",
    ""
  ],
  [
    "Affirmation non démontrée",
    "",
    "Conclusion présentée comme certaine sans éléments suffisants.",
    "Repérer une conclusion trop rapide.",
    ""
  ],
  [
    "Information à vérifier",
    "informations à vérifier,vérifications",
    "Donnée complémentaire à obtenir pour tester une hypothèse.",
    "Nommer une pièce précise et expliquer comment la lire.",
    ""
  ],
  [
    "Préconisation",
    "préconisations,action professionnelle",
    "Action réalisable reliée à un constat, un effet attendu, une condition et un indicateur.",
    "Passer de l’analyse à une décision argumentée.",
    ""
  ],
  [
    "Indicateur de suivi",
    "indicateur,indicateurs",
    "Mesure observée à intervalles réguliers pour évaluer l’effet d’une action.",
    "Suivre aussi les effets indésirables.",
    ""
  ],
  [
    "Mécanisme financier",
    "mécanisme causal",
    "Enchaînement expliquant comment une action peut influer sur un résultat ou un flux.",
    "Rendre une proposition testable.",
    ""
  ],
  [
    "Clôture",
    "clôtures",
    "Date d’arrêté des comptes de l’exercice.",
    "Choisir la bonne colonne du bilan.",
    ""
  ],
  [
    "Exercice comptable",
    "exercices de douze mois",
    "Période sur laquelle sont rassemblés les produits et les charges.",
    "Comparer des périodes de même durée.",
    ""
  ],
  [
    "Produit",
    "produits",
    "Élément qui augmente le résultat de la période.",
    "Distinguer vente et paiement.",
    ""
  ],
  [
    "Charge",
    "charges",
    "Consommation ou coût rattaché à la période qui réduit le résultat.",
    "Distinguer coût et décaissement.",
    ""
  ],
  [
    "TVA",
    "hors taxes",
    "Taxe sur la valeur ajoutée. Les montants de vente et coût du cas sont exprimés hors TVA.",
    "Comparer des montants sur une base homogène.",
    ""
  ],
  [
    "k€",
    "milliers d’euros",
    "Unité valant mille euros.",
    "Lire correctement les tableaux.",
    "2,5 k€ correspondent à 2 500 €."
  ],
  [
    "Échéance",
    "échéances",
    "Date convenue pour le paiement d’une facture.",
    "Distinguer crédit accordé et retard avéré.",
    ""
  ],
  [
    "Balance âgée",
    "",
    "Liste des créances par ancienneté ou retard.",
    "Identifier les factures échues à relancer.",
    ""
  ],
  [
    "Subvention d’exploitation",
    "subventions d’exploitation",
    "Aide destinée à soutenir l’activité courante.",
    "La prendre en compte lors du calcul de l’EBE.",
    ""
  ],
  [
    "Résultat exceptionnel",
    "élément exceptionnel,éléments exceptionnels",
    "Solde des éléments exceptionnels comptabilisés selon les règles applicables.",
    "Vérifier son existence avant de passer du RCAI au résultat net.",
    ""
  ],
  [
    "Micro-transfert",
    "micro-transferts",
    "Nouvel exercice sur d’autres chiffres qui mobilise la même méthode.",
    "Vérifier que le raisonnement se réutilise.",
    ""
  ],
  [
    "Auto-évaluation",
    "auto-évalués,auto-évaluée",
    "Comparaison de sa propre réponse à des critères explicites.",
    "Repérer ce qui reste à améliorer sans attribuer automatiquement une maîtrise.",
    ""
  ],
  [
    "Vente à crédit",
    "ventes à crédit",
    "Vente dont le paiement est différé.",
    "Identifier le droit du vendeur avant encaissement.",
    ""
  ],
  [
    "Écart en points",
    "points de pourcentage",
    "Différence entre deux taux exprimés en pourcentage.",
    "Mesurer directement le passage de 40 % à 37,5 %, soit −2,5 points.",
    ""
  ],
  [
    "Cession",
    "cessions",
    "Vente d’un actif durable.",
    "Identifier une entrée possible dans les flux d’investissement.",
    ""
  ],
  [
    "Augmentation de capital",
    "",
    "Apport de ressources par les associés au capital d’une société.",
    "Identifier un flux de financement lorsqu’il est versé en numéraire.",
    ""
  ],
  [
    "Rupture de stock",
    "ruptures",
    "Indisponibilité d’une référence au moment où un client la demande.",
    "Surveiller les effets d’une réduction des stocks.",
    ""
  ],
  [
    "Système d’information",
    "systèmes d’information,SI",
    "Organisation des données, outils et personnes qui produisent l’information utile.",
    "Fiabiliser un processus et ses indicateurs.",
    ""
  ],
  [
    "Ressources humaines",
    "RH",
    "Fonction chargée notamment des compétences et de l’organisation du travail.",
    "Identifier des actions de formation, de coordination ou de planification.",
    ""
  ],
  [
    "Masse salariale",
    "",
    "Ensemble des rémunérations sur une période, selon le périmètre précisé.",
    "Analyser l’évolution du coût du travail.",
    ""
  ],
  [
    "Délai de paiement",
    "délais de paiement",
    "Temps accordé ou réellement observé entre facturation et règlement.",
    "Étudier la durée pendant laquelle les clients mobilisent de la trésorerie.",
    ""
  ],
  [
    "Rotation des stocks",
    "",
    "Vitesse de renouvellement des stocks.",
    "Repérer des articles qui se vendent lentement.",
    "Coût vendu / stock moyen, à périmètre constant."
  ]
];
