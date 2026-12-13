/* Locale: country/region (sets currency) + language. Same options as dreamandrave.com (Dec 2026).
   Prices are stored in EUR. Other currencies are converted with Shopify's published rates
   (cdn.shopify.com/s/javascripts/currencies.js, read 13 Dec 2026) and shown as estimates;
   the store's checkout sets the final amount. */
(() => {
  const COUNTRIES = [
    ['AU', 'Australia', 'AUD'], ['AT', 'Austria', 'EUR'], ['BE', 'Belgium', 'EUR'], ['BR', 'Brazil', 'EUR'],
    ['HR', 'Croatia', 'EUR'], ['CZ', 'Czechia', 'CZK'], ['DK', 'Denmark', 'DKK'], ['FI', 'Finland', 'EUR'],
    ['FR', 'France', 'EUR'], ['DE', 'Germany', 'EUR'], ['GR', 'Greece', 'EUR'], ['HU', 'Hungary', 'HUF'],
    ['IE', 'Ireland', 'EUR'], ['IT', 'Italy', 'EUR'], ['LU', 'Luxembourg', 'EUR'], ['NL', 'Netherlands', 'EUR'],
    ['NO', 'Norway', 'EUR'], ['PL', 'Poland', 'PLN'], ['PT', 'Portugal', 'EUR'], ['RO', 'Romania', 'RON'],
    ['SK', 'Slovakia', 'EUR'], ['SI', 'Slovenia', 'EUR'], ['ES', 'Spain', 'EUR'], ['SE', 'Sweden', 'SEK'],
    ['GB', 'United Kingdom', 'GBP'], ['US', 'United States', 'USD']];
  // Shopify rates are "1 unit = x USD". EUR → X = EUR / X.
  const USD = { EUR: 1.07877, USD: 1, GBP: 1.29307, AUD: .651993, CZK: .0440547, DKK: .144301, HUF: .00293202, PLN: .241495, RON: .20175, SEK: .0957431 };
  const SYM = { EUR: '€', USD: '$', GBP: '£', AUD: '$', CZK: 'Kč', DKK: 'kr.', HUF: 'Ft', PLN: 'zł', RON: 'Lei', SEK: 'kr' };
  const LANGS = [['en', 'English'], ['de', 'Deutsch'], ['fr', 'Français'], ['es', 'Español'], ['pt-BR', 'Português (Brasil)']];

  const T = {
    en: {
      hero1: "Hands free.", hero2: "Fully in it.", introSkip: "Skip", prev: "Previous", next: "Next", revAria: "Customer reviews", signUp: "Sign up", oneLess: "One less", oneMore: "One more", nfLabel: "Error 404", nfH: "Wrong room.", nfCta: "Back to the floor", trFrom: "Translated from {l}", stepsAria: "Six steps", mHomeT: "Dream & Rave · Ravebag and gear for the night, hands free", mHomeD: "The D&R Ravebag, fans and tees. Phone, water and keys on you, hands free all night. VAT included, delivered across Europe in 5–8 business days.", mShopD: "All Dream & Rave gear: the Ravebag, fans, ribbons, carabiners, bottlecaps and tees. VAT included, delivered across Europe.", mBagsD: "The D&R Ravebag. Phone, water, keys on you, hands free all night. VAT included, delivered across Europe.", mAccD: "Fans, ribbons, carabiners and bottlecaps for the Ravebag and the floor. VAT included, delivered across Europe.", mClothesD: "D&R tees. Black, heavy, oversized, made for the floor.", mFaqT: "FAQ · Delivery, returns and taxes · Dream & Rave", mFaqD: "Delivery times, tracking, EU taxes, returns and refunds at Dream & Rave. Short answers from our shipping and refund policies.", mOdT: "Order & delivery · Dream & Rave", mOdD: "How ordering works at Dream & Rave: ships within 2 business days, 5–8 business days across Europe, EU taxes included, 14 days to return.", m404T: "Page not found · Dream & Rave",
      currency: 'Currency', searchPh: 'Search gear', noResults: 'Nothing matches that. Try another word.', results: 'results',
      newTag: 'New',
      skip: 'Skip to content', home: 'Home', gear: 'Gear', about: 'About', orders: 'Order & delivery', bag: 'Bag',
      enter: 'Enter', clothes: 'Clothes', accessories: 'Accessories', bags: 'Bags', all: 'All', allGear: 'All gear',
      newArrival: 'New arrival', seeAll: 'See all',
      statement: "We don't sell festival accessories. We make tools for people chasing the night.", takeIt: 'Take it with you',
      revTitle: 'What ravers say', revMeta: '4.7 out of 5 · 52 reviews', revAll: 'All reviews on Judge.me', verified: 'Verified buyer',
      faqTitle: 'Questions', faqAll: 'All questions', faqLead: 'Ordering, delivery, returns. The short answers.',
      footPhoto: 'Same floor.<br>New night.', newsH: 'Get the drop', newsP: 'One email when something new lands. Nothing else.', email: 'Email address',
      help: 'Help', contact: 'Contact', shipping: 'Shipping', returns: 'Returns', faq: 'FAQ',
      terms: 'Terms', privacy: 'Privacy', refunds: 'Refunds', legal: 'Legal notice',
      taxH: 'EU customers', taxP: 'All taxes are included in the product price. No additional import fees or taxes will be charged after checkout.',
      payH: 'Payment methods', vatLine: 'Prices include VAT.',
      yourBag: 'Your bag', subtotal: 'Subtotal · VAT incl.', checkout: 'Checkout', shipCalc: 'Shipping calculated at checkout', empty: 'Empty. For now.', close: 'Close',
      soon: 'Soon', items: 'items', gone: 'gone',
      details: 'Details', care: 'Care', shipRet: 'Shipping & returns', sizeGuide: 'Size guide', sizeSoon: 'Size chart lands with the drop.',
      sizeAdd: 'Size / Add', dropping: 'Dropping soon', moreTitle: 'Take more with you', fanCap: 'Every bag ships with a fan and a bottlecap.',
      shipBody: 'Orders ship within 2 business days. Delivery in 5–8 business days across Europe. 14 days to return.',
      locTitle: 'Country / region', locLang: 'Language', locSave: 'Update', locNote: 'Converted at the store’s daily rate. Your final amount shows at checkout.',
      odLabel: 'Order & delivery', odH: 'From checkout to the floor.', odLead: 'Everything between pressing pay and wearing it out. Six steps, no surprises.', odScroll: 'Scroll',
      s1t: 'You order.', s1b: 'Pick your gear and pay the way you like: iDEAL | Wero, cards, PayPal, Klarna, Apple Pay and more. Shipping cost shows at checkout, before you pay. A free fan and bottlecap come with every order.',
      s2t: 'We pack it.', s2b: 'Order on a weekday (holidays excluded) and it ships within 2 business days. Your delivery time arrives by email with your order number.',
      s3t: 'Tracking lands.', s3b: 'Within 24 hours of dispatch you get a tracking number by email. Give the carrier a few hours to update it.',
      s4t: 'On the way.', s4b: 'Delivery takes 5–8 business days across Europe. If anything slows it down, we email you.',
      s5t: 'It’s yours.', s5b: 'Inside the EU every tax is already in the price, so nothing extra is charged at the door. Lost or damaged? Tell us within 7 days of the estimated delivery date and we sort it with the carrier.',
      s6t: 'Changed your mind?', s6b: 'You have 14 days after delivery to ask for a return. Unworn, tags on, original packaging. Email us, we send a label, and the refund goes to your original payment method within 10 business days of approval.',
      odEndH: 'Ready when you are.', odEndCta: 'See the gear', odFull: 'Full terms',
    },
    de: {
      hero1: "Hände frei.", hero2: "Voll dabei.", introSkip: "Überspringen", prev: "Zurück", next: "Weiter", revAria: "Kundenbewertungen", signUp: "Anmelden", oneLess: "Eins weniger", oneMore: "Eins mehr", nfLabel: "Fehler 404", nfH: "Falscher Raum.", nfCta: "Zurück auf den Floor", trFrom: "Übersetzt · Original auf {l}", stepsAria: "Sechs Schritte", mHomeT: "Dream & Rave · Ravebag und Zubehör für die Nacht, Hände frei", mHomeD: "Die D&R Ravebag, Fächer und T-Shirts. Handy, Wasser und Schlüssel am Körper, die ganze Nacht Hände frei. Inkl. MwSt., Lieferung in ganz Europa in 5–8 Werktagen.", mShopD: "Alles von Dream & Rave: Ravebag, Fächer, Bänder, Karabiner, Flaschenaufsätze und T-Shirts. Inkl. MwSt., Lieferung in ganz Europa.", mBagsD: "Die D&R Ravebag. Handy, Wasser, Schlüssel am Körper, die ganze Nacht Hände frei. Inkl. MwSt., Lieferung in ganz Europa.", mAccD: "Fächer, Bänder, Karabiner und Flaschenaufsätze für die Ravebag und den Floor. Inkl. MwSt., Lieferung in ganz Europa.", mClothesD: "D&R T-Shirts. Schwarz, schwer, oversized, gemacht für den Floor.", mFaqT: "FAQ · Lieferung, Rückgabe und Steuern · Dream & Rave", mFaqD: "Lieferzeiten, Sendungsverfolgung, EU-Steuern, Rückgabe und Erstattung bei Dream & Rave. Kurze Antworten aus unseren Versand- und Rückgaberichtlinien.", mOdT: "Bestellung & Lieferung · Dream & Rave", mOdD: "So funktioniert Bestellen bei Dream & Rave: Versand in 2 Werktagen, 5–8 Werktage Lieferung in Europa, EU-Steuern inklusive, 14 Tage Rückgabe.", m404T: "Seite nicht gefunden · Dream & Rave",
      currency: 'Währung', searchPh: 'Shop durchsuchen', noResults: 'Nichts gefunden. Versuch ein anderes Wort.', results: 'Treffer',
      newTag: 'Neu',
      skip: 'Zum Inhalt', home: 'Start', gear: 'Shop', about: 'Über uns', orders: 'Bestellung & Lieferung', bag: 'Tasche',
      enter: 'Rein', clothes: 'Kleidung', accessories: 'Zubehör', bags: 'Taschen', all: 'Alle', allGear: 'Shop',
      newArrival: 'Neu', seeAll: 'Alles ansehen',
      statement: 'Wir verkaufen kein Festival-Zubehör. Wir machen Werkzeug für Leute, die der Nacht hinterherjagen.', takeIt: 'Nimm sie mit',
      revTitle: 'Was Raver sagen', revMeta: '4,7 von 5 · 52 Bewertungen', revAll: 'Alle Bewertungen auf Judge.me', verified: 'Verifizierter Kauf',
      faqTitle: 'Fragen', faqAll: 'Alle Fragen', faqLead: 'Bestellen, Lieferung, Rückgabe. Die kurzen Antworten.',
      footPhoto: 'Gleicher Floor.<br>Neue Nacht.', newsH: 'Neuheiten per Mail', newsP: 'Eine Mail, wenn etwas Neues kommt. Sonst nichts.', email: 'E-Mail-Adresse',
      help: 'Hilfe', contact: 'Kontakt', shipping: 'Versand', returns: 'Rückgabe', faq: 'FAQ',
      terms: 'AGB', privacy: 'Datenschutz', refunds: 'Erstattung', legal: 'Impressum',
      taxH: 'Kunden in der EU', taxP: 'Alle Steuern sind im Produktpreis enthalten. Nach dem Checkout fallen keine weiteren Einfuhrgebühren oder Steuern an.',
      payH: 'Zahlungsarten', vatLine: 'Preise inkl. MwSt.',
      yourBag: 'Deine Tasche', subtotal: 'Zwischensumme · inkl. MwSt.', checkout: 'Zur Kasse', shipCalc: 'Versand wird an der Kasse berechnet', empty: 'Leer. Noch.', close: 'Schließen',
      soon: 'Bald', items: 'Artikel', gone: 'weg',
      details: 'Details', care: 'Pflege', shipRet: 'Versand & Rückgabe', sizeGuide: 'Größen', sizeSoon: 'Die Größentabelle kommt mit der Kollektion.',
      sizeAdd: 'Größe / Dazu', dropping: 'Kommt bald', moreTitle: 'Nimm mehr mit', fanCap: 'Jede Tasche kommt mit Fächer und Flaschenaufsatz.',
      shipBody: 'Versand innerhalb von 2 Werktagen. Lieferung in 5–8 Werktagen in ganz Europa. 14 Tage Rückgabe.',
      locTitle: 'Land / Region', locLang: 'Sprache', locSave: 'Übernehmen', locNote: 'Umgerechnet zum Tageskurs des Shops. Den Endbetrag siehst du an der Kasse.',
      odLabel: 'Bestellung & Lieferung', odH: 'Vom Checkout auf den Floor.', odLead: 'Alles zwischen Bezahlen und Tragen. Sechs Schritte, keine Überraschungen.', odScroll: 'Scrollen',
      s1t: 'Du bestellst.', s1b: 'Such dir aus, was du willst, und zahl, wie du magst: iDEAL | Wero, Karte, PayPal, Klarna, Apple Pay und mehr. Die Versandkosten siehst du an der Kasse, bevor du zahlst. Ein Fächer und ein Flaschenaufsatz sind bei jeder Bestellung gratis dabei.',
      s2t: 'Wir packen.', s2b: 'Bestellst du an einem Werktag (außer Feiertagen), geht das Paket innerhalb von 2 Werktagen raus. Die Lieferzeit kommt per Mail mit deiner Bestellnummer.',
      s3t: 'Die Sendungsnummer kommt.', s3b: 'Innerhalb von 24 Stunden nach dem Versand bekommst du eine Sendungsnummer per Mail. Gib dem Paketdienst ein paar Stunden, sie zu aktualisieren.',
      s4t: 'Unterwegs.', s4b: 'Die Lieferung dauert in Europa 5–8 Werktage. Wenn sich etwas verzögert, schreiben wir dir.',
      s5t: 'Angekommen.', s5b: 'In der EU sind alle Steuern schon im Preis, an der Tür zahlst du nichts extra. Verloren oder beschädigt? Melde dich innerhalb von 7 Tagen nach dem geschätzten Liefertermin, wir klären es mit dem Paketdienst.',
      s6t: 'Doch nicht?', s6b: 'Du hast 14 Tage nach Erhalt, um eine Rückgabe anzufragen. Ungetragen, mit Etikett, in Originalverpackung. Schreib uns, wir schicken ein Label, und das Geld geht innerhalb von 10 Werktagen nach Freigabe zurück auf deine Zahlungsart.',
      odEndH: 'Bereit, wenn du es bist.', odEndCta: 'Zum Shop', odFull: 'Alle Bedingungen',
    },
    fr: {
      hero1: "Mains libres.", hero2: "À fond dedans.", introSkip: "Passer", prev: "Précédent", next: "Suivant", revAria: "Avis clients", signUp: "S’inscrire", oneLess: "Un de moins", oneMore: "Un de plus", nfLabel: "Erreur 404", nfH: "Mauvaise salle.", nfCta: "Retour sur le dancefloor", trFrom: "Traduit · original en {l}", stepsAria: "Six étapes", mHomeT: "Dream & Rave · Ravebag et accessoires pour la nuit, mains libres", mHomeD: "Le Ravebag D&R, des éventails et des t-shirts. Téléphone, eau et clés sur toi, les mains libres toute la nuit. TTC, livré dans toute l’Europe en 5 à 8 jours ouvrés.", mShopD: "Toute la boutique Dream & Rave : Ravebag, éventails, rubans, mousquetons, bouchons et t-shirts. TTC, livré dans toute l’Europe.", mBagsD: "Le Ravebag D&R. Téléphone, eau, clés sur toi, les mains libres toute la nuit. TTC, livré dans toute l’Europe.", mAccD: "Éventails, rubans, mousquetons et bouchons pour le Ravebag et le dancefloor. TTC, livré dans toute l’Europe.", mClothesD: "T-shirts D&R. Noirs, épais, oversize, faits pour le dancefloor.", mFaqT: "FAQ · Livraison, retours et taxes · Dream & Rave", mFaqD: "Délais de livraison, suivi, taxes UE, retours et remboursements chez Dream & Rave. Des réponses courtes, tirées de nos conditions de livraison et de remboursement.", mOdT: "Commande & livraison · Dream & Rave", mOdD: "Comment commander chez Dream & Rave : expédié sous 2 jours ouvrés, 5 à 8 jours ouvrés en Europe, taxes UE incluses, 14 jours pour retourner.", m404T: "Page introuvable · Dream & Rave",
      currency: 'Devise', searchPh: 'Rechercher', noResults: 'Rien ne correspond. Essaie un autre mot.', results: 'résultats',
      newTag: 'Nouveau',
      skip: 'Aller au contenu', home: 'Accueil', gear: 'Boutique', about: 'À propos', orders: 'Commande & livraison', bag: 'Panier',
      enter: 'Entrer', clothes: 'Vêtements', accessories: 'Accessoires', bags: 'Sacs', all: 'Tout', allGear: 'Boutique',
      newArrival: 'Nouveautés', seeAll: 'Tout voir',
      statement: 'On ne vend pas des accessoires de festival. On fait des outils pour celles et ceux qui courent après la nuit.', takeIt: 'Emporte-le',
      revTitle: 'Ce que disent les ravers', revMeta: '4,7 sur 5 · 52 avis', revAll: 'Tous les avis sur Judge.me', verified: 'Achat vérifié',
      faqTitle: 'Questions', faqAll: 'Toutes les questions', faqLead: 'Commande, livraison, retours. Les réponses courtes.',
      footPhoto: 'Même dancefloor.<br>Nouvelle nuit.', newsH: 'Les nouveautés par e-mail', newsP: 'Un e-mail quand quelque chose de nouveau arrive. Rien d’autre.', email: 'Adresse e-mail',
      help: 'Aide', contact: 'Contact', shipping: 'Livraison', returns: 'Retours', faq: 'FAQ',
      terms: 'CGV', privacy: 'Confidentialité', refunds: 'Remboursements', legal: 'Mentions légales',
      taxH: 'Clients UE', taxP: 'Toutes les taxes sont incluses dans le prix. Aucun frais d’importation ni taxe supplémentaire après le paiement.',
      payH: 'Moyens de paiement', vatLine: 'Prix TTC.',
      yourBag: 'Ton panier', subtotal: 'Sous-total · TTC', checkout: 'Paiement', shipCalc: 'Livraison calculée au paiement', empty: 'Vide. Pour l’instant.', close: 'Fermer',
      soon: 'Bientôt', items: 'articles', gone: 'épuisé',
      details: 'Détails', care: 'Entretien', shipRet: 'Livraison & retours', sizeGuide: 'Guide des tailles', sizeSoon: 'Le guide des tailles arrive avec la collection.',
      sizeAdd: 'Taille / Ajouter', dropping: 'Bientôt dispo', moreTitle: 'Emporte plus', fanCap: 'Chaque sac est livré avec un éventail et un bouchon.',
      shipBody: 'Expédition sous 2 jours ouvrés. Livraison en 5 à 8 jours ouvrés en Europe. 14 jours pour retourner.',
      locTitle: 'Pays / région', locLang: 'Langue', locSave: 'Appliquer', locNote: 'Converti au taux du jour de la boutique. Le montant final s’affiche au paiement.',
      odLabel: 'Commande & livraison', odH: 'Du paiement au dancefloor.', odLead: 'Tout ce qui se passe entre le paiement et la première sortie. Six étapes, aucune surprise.', odScroll: 'Défiler',
      s1t: 'Tu commandes.', s1b: 'Choisis tes articles et paie comme tu veux : iDEAL | Wero, carte, PayPal, Klarna, Apple Pay et plus. Les frais de livraison s’affichent au paiement, avant de payer. Un éventail et un bouchon sont offerts avec chaque commande.',
      s2t: 'On prépare.', s2b: 'Commande un jour ouvré (hors jours fériés) et c’est expédié sous 2 jours ouvrés. Le délai de livraison arrive par e-mail avec ton numéro de commande.',
      s3t: 'Le suivi arrive.', s3b: 'Dans les 24 heures après l’expédition, tu reçois un numéro de suivi par e-mail. Laisse quelques heures au transporteur pour le mettre à jour.',
      s4t: 'En route.', s4b: 'La livraison prend 5 à 8 jours ouvrés en Europe. Si quelque chose ralentit, on t’écrit.',
      s5t: 'C’est à toi.', s5b: 'Dans l’UE, toutes les taxes sont déjà dans le prix : rien de plus à payer à la livraison. Perdu ou abîmé ? Préviens-nous dans les 7 jours après la date estimée, on règle ça avec le transporteur.',
      s6t: 'Tu changes d’avis ?', s6b: 'Tu as 14 jours après réception pour demander un retour. Non porté, étiquettes attachées, emballage d’origine. Écris-nous, on t’envoie une étiquette, et le remboursement part sur ton moyen de paiement sous 10 jours ouvrés après validation.',
      odEndH: 'Prêt quand tu l’es.', odEndCta: 'Voir la boutique', odFull: 'Conditions complètes',
    },
    es: {
      hero1: "Manos libres.", hero2: "Todo dentro.", introSkip: "Saltar", prev: "Anterior", next: "Siguiente", revAria: "Reseñas de clientes", signUp: "Suscribirse", oneLess: "Uno menos", oneMore: "Uno más", nfLabel: "Error 404", nfH: "Sala equivocada.", nfCta: "Volver a la pista", trFrom: "Traducido del {l}", stepsAria: "Seis pasos", mHomeT: "Dream & Rave · Ravebag y accesorios para la noche, manos libres", mHomeD: "El Ravebag de D&R, abanicos y camisetas. Móvil, agua y llaves contigo, manos libres toda la noche. IVA incluido, entrega en toda Europa en 5–8 días hábiles.", mShopD: "Toda la tienda Dream & Rave: Ravebag, abanicos, cintas, mosquetones, tapones y camisetas. IVA incluido, entrega en toda Europa.", mBagsD: "El Ravebag de D&R. Móvil, agua y llaves contigo, manos libres toda la noche. IVA incluido, entrega en toda Europa.", mAccD: "Abanicos, cintas, mosquetones y tapones para el Ravebag y la pista. IVA incluido, entrega en toda Europa.", mClothesD: "Camisetas D&R. Negras, gruesas, oversize, hechas para la pista.", mFaqT: "FAQ · Envíos, devoluciones e impuestos · Dream & Rave", mFaqD: "Plazos de entrega, seguimiento, impuestos de la UE, devoluciones y reembolsos en Dream & Rave. Respuestas cortas a partir de nuestras políticas de envío y reembolso.", mOdT: "Pedidos y entregas · Dream & Rave", mOdD: "Cómo funciona un pedido en Dream & Rave: envío en 2 días hábiles, 5–8 días hábiles en Europa, impuestos de la UE incluidos, 14 días para devolver.", m404T: "Página no encontrada · Dream & Rave",
      currency: 'Moneda', searchPh: 'Buscar', noResults: 'Nada coincide. Prueba otra palabra.', results: 'resultados',
      newTag: 'Nuevo',
      skip: 'Ir al contenido', home: 'Inicio', gear: 'Tienda', about: 'Nosotros', orders: 'Pedidos y entregas', bag: 'Bolsa',
      enter: 'Entrar', clothes: 'Ropa', accessories: 'Accesorios', bags: 'Bolsos', all: 'Todo', allGear: 'Tienda',
      newArrival: 'Novedades', seeAll: 'Ver todo',
      statement: 'No vendemos accesorios de festival. Hacemos herramientas para quien persigue la noche.', takeIt: 'Llévatelo',
      revTitle: 'Lo que dicen los ravers', revMeta: '4,7 de 5 · 52 reseñas', revAll: 'Todas las reseñas en Judge.me', verified: 'Compra verificada',
      faqTitle: 'Preguntas', faqAll: 'Todas las preguntas', faqLead: 'Pedidos, envíos, devoluciones. Las respuestas cortas.',
      footPhoto: 'Misma pista.<br>Nueva noche.', newsH: 'Novedades por email', newsP: 'Un email cuando llega algo nuevo. Nada más.', email: 'Correo electrónico',
      help: 'Ayuda', contact: 'Contacto', shipping: 'Envíos', returns: 'Devoluciones', faq: 'FAQ',
      terms: 'Condiciones', privacy: 'Privacidad', refunds: 'Reembolsos', legal: 'Aviso legal',
      taxH: 'Clientes de la UE', taxP: 'Todos los impuestos están incluidos en el precio. No se cobran tasas de importación ni impuestos adicionales después del pago.',
      payH: 'Métodos de pago', vatLine: 'Precios con IVA.',
      yourBag: 'Tu bolsa', subtotal: 'Subtotal · IVA incl.', checkout: 'Pagar', shipCalc: 'Envío calculado al pagar', empty: 'Vacía. Por ahora.', close: 'Cerrar',
      soon: 'Pronto', items: 'artículos', gone: 'agotado',
      details: 'Detalles', care: 'Cuidado', shipRet: 'Envíos y devoluciones', sizeGuide: 'Guía de tallas', sizeSoon: 'La guía de tallas llega con la colección.',
      sizeAdd: 'Talla / Añadir', dropping: 'Muy pronto', moreTitle: 'Llévate más', fanCap: 'Cada bolso incluye un abanico y un tapón.',
      shipBody: 'Enviamos en 2 días hábiles. Entrega en 5–8 días hábiles en Europa. 14 días para devolver.',
      locTitle: 'País / región', locLang: 'Idioma', locSave: 'Aplicar', locNote: 'Convertido al cambio diario de la tienda. El importe final aparece al pagar.',
      odLabel: 'Pedidos y entregas', odH: 'Del pago a la pista.', odLead: 'Todo lo que pasa entre pagar y estrenarlo. Seis pasos, sin sorpresas.', odScroll: 'Desliza',
      s1t: 'Haces el pedido.', s1b: 'Elige lo que quieras y paga como prefieras: iDEAL | Wero, tarjeta, PayPal, Klarna, Apple Pay y más. El coste de envío aparece al pagar, antes de confirmar. Cada pedido incluye un abanico y un tapón gratis.',
      s2t: 'Lo preparamos.', s2b: 'Si pides en día laborable (festivos excluidos), sale en 2 días hábiles. El plazo de entrega te llega por email con tu número de pedido.',
      s3t: 'Llega el seguimiento.', s3b: 'En las 24 horas tras el envío recibes un número de seguimiento por email. Dale unas horas al transportista para actualizarlo.',
      s4t: 'En camino.', s4b: 'La entrega tarda 5–8 días hábiles en Europa. Si algo lo retrasa, te escribimos.',
      s5t: 'Ya es tuyo.', s5b: 'En la UE todos los impuestos ya están en el precio, así que no pagas nada extra en la puerta. ¿Perdido o dañado? Avísanos en los 7 días siguientes a la fecha estimada y lo resolvemos con el transportista.',
      s6t: '¿Cambias de idea?', s6b: 'Tienes 14 días desde la entrega para pedir una devolución. Sin usar, con etiquetas y en su embalaje original. Escríbenos, te mandamos una etiqueta y el reembolso vuelve a tu método de pago en 10 días hábiles tras aprobarlo.',
      odEndH: 'Listo cuando tú lo estés.', odEndCta: 'Ver la tienda', odFull: 'Condiciones completas',
    },
    'pt-BR': {
      hero1: "Mãos livres.", hero2: "Por inteiro.", introSkip: "Pular", prev: "Anterior", next: "Próximo", revAria: "Avaliações de clientes", signUp: "Cadastrar", oneLess: "Um a menos", oneMore: "Um a mais", nfLabel: "Erro 404", nfH: "Sala errada.", nfCta: "Voltar pra pista", trFrom: "Traduzido do {l}", stepsAria: "Seis passos", mHomeT: "Dream & Rave · Ravebag e acessórios pra noite, mãos livres", mHomeD: "A Ravebag da D&R, leques e camisetas. Celular, água e chaves com você, mãos livres a noite toda. IVA incluso, entrega em toda a Europa em 5–8 dias úteis.", mShopD: "Toda a loja Dream & Rave: Ravebag, leques, fitas, mosquetões, tampas e camisetas. IVA incluso, entrega em toda a Europa.", mBagsD: "A Ravebag da D&R. Celular, água e chaves com você, mãos livres a noite toda. IVA incluso, entrega em toda a Europa.", mAccD: "Leques, fitas, mosquetões e tampas pra Ravebag e pra pista. IVA incluso, entrega em toda a Europa.", mClothesD: "Camisetas D&R. Pretas, pesadas, oversized, feitas pra pista.", mFaqT: "FAQ · Entrega, devoluções e impostos · Dream & Rave", mFaqD: "Prazos de entrega, rastreio, impostos da UE, devoluções e reembolsos na Dream & Rave. Respostas curtas a partir das nossas políticas de envio e reembolso.", mOdT: "Pedidos e entrega · Dream & Rave", mOdD: "Como funciona um pedido na Dream & Rave: envio em até 2 dias úteis, 5–8 dias úteis na Europa, impostos da UE inclusos, 14 dias para devolver.", m404T: "Página não encontrada · Dream & Rave",
      currency: 'Moeda', searchPh: 'Buscar', noResults: 'Nada encontrado. Tente outra palavra.', results: 'resultados',
      newTag: 'Novo',
      skip: 'Pular para o conteúdo', home: 'Início', gear: 'Loja', about: 'Sobre', orders: 'Pedidos e entrega', bag: 'Sacola',
      enter: 'Entrar', clothes: 'Roupas', accessories: 'Acessórios', bags: 'Bolsas', all: 'Tudo', allGear: 'Loja',
      newArrival: 'Novidades', seeAll: 'Ver tudo',
      statement: 'A gente não vende acessório de festival. A gente faz ferramenta pra quem corre atrás da noite.', takeIt: 'Leve com você',
      revTitle: 'O que os ravers dizem', revMeta: '4,7 de 5 · 52 avaliações', revAll: 'Todas as avaliações no Judge.me', verified: 'Compra verificada',
      faqTitle: 'Perguntas', faqAll: 'Todas as perguntas', faqLead: 'Pedido, entrega, devolução. As respostas curtas.',
      footPhoto: 'Mesma pista.<br>Nova noite.', newsH: 'Novidades por e-mail', newsP: 'Um e-mail quando chegar algo novo. Só isso.', email: 'E-mail',
      help: 'Ajuda', contact: 'Contato', shipping: 'Envio', returns: 'Devoluções', faq: 'FAQ',
      terms: 'Termos', privacy: 'Privacidade', refunds: 'Reembolsos', legal: 'Aviso legal',
      taxH: 'Clientes da UE', taxP: 'Todos os impostos estão incluídos no preço. Nenhuma taxa de importação ou imposto extra é cobrado depois do pagamento.',
      payH: 'Formas de pagamento', vatLine: 'Preços com IVA.',
      yourBag: 'Sua sacola', subtotal: 'Subtotal · IVA incl.', checkout: 'Finalizar', shipCalc: 'Frete calculado no checkout', empty: 'Vazia. Por enquanto.', close: 'Fechar',
      soon: 'Em breve', items: 'itens', gone: 'esgotado',
      details: 'Detalhes', care: 'Cuidados', shipRet: 'Envio e devoluções', sizeGuide: 'Tabela de medidas', sizeSoon: 'A tabela de medidas chega com a coleção.',
      sizeAdd: 'Tamanho / Adicionar', dropping: 'Em breve', moreTitle: 'Leve mais', fanCap: 'Toda bolsa vem com um leque e uma tampa.',
      shipBody: 'Envio em até 2 dias úteis. Entrega em 5–8 dias úteis na Europa. 14 dias para devolver.',
      locTitle: 'País / região', locLang: 'Idioma', locSave: 'Atualizar', locNote: 'Convertido pela cotação diária da loja. O valor final aparece no checkout.',
      odLabel: 'Pedidos e entrega', odH: 'Do checkout pra pista.', odLead: 'Tudo entre pagar e estrear. Seis passos, sem surpresa.', odScroll: 'Role',
      s1t: 'Você pede.', s1b: 'Escolha o que quiser e pague do seu jeito: iDEAL | Wero, cartão, PayPal, Klarna, Apple Pay e mais. O frete aparece no checkout, antes de pagar. Todo pedido leva um leque e uma tampa de brinde.',
      s2t: 'A gente embala.', s2b: 'Pedido feito em dia útil (sem feriados) sai em até 2 dias úteis. O prazo de entrega chega por e-mail com o número do pedido.',
      s3t: 'Chega o rastreio.', s3b: 'Em até 24 horas após o envio você recebe o código de rastreio por e-mail. Dê algumas horas para a transportadora atualizar.',
      s4t: 'A caminho.', s4b: 'A entrega leva 5–8 dias úteis na Europa. Se algo atrasar, a gente te avisa por e-mail.',
      s5t: 'É seu.', s5b: 'Na UE todos os impostos já estão no preço, então não tem nada extra na entrega. Perdido ou danificado? Avise em até 7 dias após a data estimada e a gente resolve com a transportadora.',
      s6t: 'Mudou de ideia?', s6b: 'Você tem 14 dias após o recebimento para pedir devolução. Sem uso, com etiqueta e na embalagem original. Mande um e-mail, a gente envia a etiqueta, e o reembolso volta para sua forma de pagamento em até 10 dias úteis após a aprovação.',
      odEndH: 'Pronto quando você estiver.', odEndCta: 'Ver a loja', odFull: 'Termos completos',
    },
  };

  let saved = {}; try { saved = JSON.parse(localStorage.getItem('dr-loc')) || {}; } catch {}
  const navLang = (navigator.language || 'en').toLowerCase();
  const guess = navLang.startsWith('pt') ? 'pt-BR' : (LANGS.find(([k]) => navLang.startsWith(k)) || ['en'])[0];
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (T[urlLang] && urlLang !== saved.l) { saved.l = urlLang; try { localStorage.setItem('dr-loc', JSON.stringify(saved)); } catch {} }
  const lang = T[urlLang] ? urlLang : T[saved.l] ? saved.l : guess;
  const CURS = ['EUR', 'USD', 'GBP', 'AUD', 'CZK', 'DKK', 'HUF', 'PLN', 'RON', 'SEK'];
  const cur = CURS.includes(saved.cur) ? saved.cur : 'EUR';
  const rate = USD.EUR / USD[cur];
  const whole = ['HUF', 'CZK'].includes(cur) ? 0 : 2;
  const fmt = new Intl.NumberFormat(lang === 'en' ? 'en-IE' : lang, { style: 'currency', currency: cur, minimumFractionDigits: whole, maximumFractionDigits: whole });
  const t = k => (T[lang] && T[lang][k]) ?? T.en[k] ?? k;
  document.documentElement.lang = lang;

  window.DRi18n = {
    lang, cur, CURS, LANGS, COUNTRIES, SYM, t,
    money: eurValue => eurValue == null ? t('soon') : fmt.format(eurValue * rate),
    set(o) {
      const next = { cur, l: lang, ...o }; localStorage.setItem('dr-loc', JSON.stringify(next));
      const u = new URL(location.href); next.l === 'en' ? u.searchParams.delete('lang') : u.searchParams.set('lang', next.l);
      location.href = u.toString();
    },
    url(path, l = lang) { const u = new URL(path, location.origin); if (l !== 'en') u.searchParams.set('lang', l); return u.toString(); },
    apply(root = document) {
      root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
      root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    },
  };
})();
