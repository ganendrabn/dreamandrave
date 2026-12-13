/* Localised catalogue, FAQ and reviews. Runs after products.js + content.js and swaps the copy
   in place for the active language, so every page renders in one language only.
   English stays the source in products.js / content.js. */
(() => {
  const lang = window.DRi18n.lang;

  /* ---------- products ---------- */
  const P = {
    de: {
      ravebag: { name: 'D&R™ Ravebag', line: 'Kein einziger Gedanke daran. Genau darum geht’s.', story: 'Handy, Schlüssel, Karte, Wasser. Am Körper, aus dem Weg, während der Raum sich bewegt. Fächer und Flaschenaufsatz liegen mit im Karton.', specs: [['Volumen', '± 1,3 l'], ['Maße', '20 × 13 × 5 cm'], ['Gurt', 'Verstellbar'], ['Flasche', 'Integrierter Halter'], ['Im Karton', 'Tasche · Fächer · Flaschenaufsatz']], care: 'Mit einem feuchten Tuch abwischen. An der Luft trocknen.', optionName: 'Fächer', v: { 'Small fan 23 cm / Black': 'Kleiner Fächer 23 cm / Schwarz', 'Small fan 23 cm / Red': 'Kleiner Fächer 23 cm / Rot', 'Large fan 28 cm / Black': 'Großer Fächer 28 cm / Schwarz', 'Large fan 28 cm / Red': 'Großer Fächer 28 cm / Rot' } },
      ribbon: { name: 'D&R™ Band', line: 'Damit sie auch im Dunkeln deine ist.', story: 'Einfach an den Gurt clippen. Cybersigilism trägt scharfe schwarze Linien. Die schlichten gibt es in vier Farben.', specs: [['Passt an', 'Gurtschlaufe der Ravebag'], ['Farben', 'Rot · Blau · Lila · Schwarz'], ['Edition', 'Cybersigilism']], optionName: 'Stil', v: { Black: 'Schwarz', Red: 'Rot', Blue: 'Blau', Purple: 'Lila' } },
      fan: { name: 'D&R™ Fächer', line: 'Luft, drei Stunden ins Set.', story: 'Flach gefaltet, mit einem Schwung offen. Wohnt im Fächerhalter der Tasche, bis es heiß wird.', specs: [['Größe', '23 cm'], ['Gefaltet', 'Flach'], ['Farben', 'Rot · Schwarz']], optionName: 'Farbe', v: { Red: 'Rot', Black: 'Schwarz' } },
      'fan-large': { name: 'D&R™ Fächer Groß', line: 'Mehr Reichweite. Gleicher Schwung.', story: 'Fünf Zentimeter mehr. Für die Räume, in denen die Decke tropft.', specs: [['Größe', '28 cm'], ['Gefaltet', 'Flach'], ['Farben', 'Rot · Schwarz']], optionName: 'Farbe', v: { Red: 'Rot', Black: 'Schwarz' } },
      bottlecap: { name: 'D&R™ Flaschenaufsatz', line: 'Dein Drink bleibt dein Drink.', story: 'Passt auf die meisten Standardflaschen. Nichts läuft in die Tasche, nichts kommt in die Flasche.', specs: [['Passt auf', 'Die meisten Standardflaschen'], ['Dichtung', 'Auslaufsicher'], ['Farbe', 'Schwarz']], optionName: 'Farbe', v: { Black: 'Schwarz' } },
      carabiner: { name: 'D&R™ Karabiner', line: 'Einclippen. Vergessen.', story: 'Totenkopf, Stern oder klassisch. Hängt an der Tasche oder der Gürtelschlaufe. Nur zur Deko, nicht zum Klettern.', specs: [['Formen', 'Totenkopf · Stern · Klassisch'], ['Einsatz', 'Deko, nicht zum Klettern']] },
      'tee-001': { name: 'D&R™ T-Shirt 01', line: 'Lass uns leben, denn sterben müssen wir sowieso.', story: 'Schwarz, schwer, oversized. Grafik auf dem Rücken, Logo auf der Brust.', specs: [['Schnitt', 'Oversized'], ['Farbe', 'Schwarz'], ['Druck', 'Rücken + Brust']], optionName: 'Größe' },
      'tee-002': { name: 'D&R™ T-Shirt 02', line: 'Um 4 Uhr angezogen. Um 9 noch an.', story: 'Schwarz, schwer, oversized. Grafik auf dem Rücken, Logo auf der Brust.', specs: [['Schnitt', 'Oversized'], ['Farbe', 'Schwarz'], ['Druck', 'Rücken + Brust']], optionName: 'Größe' },
    },
    fr: {
      ravebag: { name: 'D&R™ Ravebag', line: 'Tu n’y as pas pensé une seule fois. C’est tout l’intérêt.', story: 'Téléphone, clés, carte, eau. Sur toi, hors du chemin, pendant que la salle bouge. Un éventail et un bouchon sont dans la boîte.', specs: [['Contenance', '± 1,3 L'], ['Dimensions', '20 × 13 × 5 cm'], ['Sangle', 'Réglable'], ['Bouteille', 'Porte-bouteille intégré'], ['Dans la boîte', 'Sac · éventail · bouchon']], care: 'Nettoyer avec un chiffon humide. Laisser sécher à l’air.', optionName: 'Éventail', v: { 'Small fan 23 cm / Black': 'Petit éventail 23 cm / Noir', 'Small fan 23 cm / Red': 'Petit éventail 23 cm / Rouge', 'Large fan 28 cm / Black': 'Grand éventail 28 cm / Noir', 'Large fan 28 cm / Red': 'Grand éventail 28 cm / Rouge' } },
      ribbon: { name: 'D&R™ Ruban', line: 'Pour qu’il reste à toi, même dans le noir.', story: 'Clipse-le sur la sangle. Cybersigilism porte des lignes noires tranchantes. Les unis existent en quatre couleurs.', specs: [['Compatible', 'Passant de sangle du Ravebag'], ['Couleurs', 'Rouge · Bleu · Violet · Noir'], ['Édition', 'Cybersigilism']], optionName: 'Style', v: { Black: 'Noir', Red: 'Rouge', Blue: 'Bleu', Purple: 'Violet' } },
      fan: { name: 'D&R™ Éventail', line: 'De l’air, trois heures après le début du set.', story: 'Se plie à plat, s’ouvre d’un coup sec. Vit dans le porte-éventail du sac jusqu’à ce que la salle chauffe.', specs: [['Taille', '23 cm'], ['Plié', 'À plat'], ['Couleurs', 'Rouge · Noir']], optionName: 'Couleur', v: { Red: 'Rouge', Black: 'Noir' } },
      'fan-large': { name: 'D&R™ Grand éventail', line: 'Plus d’envergure. Même claquement.', story: 'Cinq centimètres de plus. Pour les salles où le plafond goutte.', specs: [['Taille', '28 cm'], ['Plié', 'À plat'], ['Couleurs', 'Rouge · Noir']], optionName: 'Couleur', v: { Red: 'Rouge', Black: 'Noir' } },
      bottlecap: { name: 'D&R™ Bouchon', line: 'Ton verre reste ton verre.', story: 'S’adapte à la plupart des bouteilles standard. Rien ne coule dans le sac, rien n’entre dans la bouteille.', specs: [['Compatible', 'La plupart des bouteilles standard'], ['Étanchéité', 'Anti-fuite'], ['Couleur', 'Noir']], optionName: 'Couleur', v: { Black: 'Noir' } },
      carabiner: { name: 'D&R™ Mousqueton', line: 'Accroche-le. Oublie-le.', story: 'Tête de mort, étoile ou classique. Se suspend au sac ou au passant de ceinture. Décoratif, pas pour l’escalade.', specs: [['Formes', 'Tête de mort · Étoile · Classique'], ['Usage', 'Décoratif, pas pour l’escalade']] },
      'tee-001': { name: 'D&R™ T-shirt 01', line: 'Vivons, puisqu’il faut mourir.', story: 'Noir, épais, oversize. Visuel dans le dos, logo sur la poitrine.', specs: [['Coupe', 'Oversize'], ['Couleur', 'Noir'], ['Impression', 'Dos + poitrine']], optionName: 'Taille' },
      'tee-002': { name: 'D&R™ T-shirt 02', line: 'Porté à 4 h. Toujours là à 9 h.', story: 'Noir, épais, oversize. Visuel dans le dos, logo sur la poitrine.', specs: [['Coupe', 'Oversize'], ['Couleur', 'Noir'], ['Impression', 'Dos + poitrine']], optionName: 'Taille' },
    },
    es: {
      ravebag: { name: 'D&R™ Ravebag', line: 'No pensaste en él ni una vez. De eso se trata.', story: 'Móvil, llaves, tarjeta, agua. Contigo, sin estorbar, mientras la sala se mueve. Incluye un abanico y un tapón en la caja.', specs: [['Capacidad', '± 1,3 L'], ['Medidas', '20 × 13 × 5 cm'], ['Correa', 'Ajustable'], ['Botella', 'Soporte integrado'], ['En la caja', 'Bolso · abanico · tapón']], care: 'Limpiar con un paño húmedo. Secar al aire.', optionName: 'Abanico', v: { 'Small fan 23 cm / Black': 'Abanico pequeño 23 cm / Negro', 'Small fan 23 cm / Red': 'Abanico pequeño 23 cm / Rojo', 'Large fan 28 cm / Black': 'Abanico grande 28 cm / Negro', 'Large fan 28 cm / Red': 'Abanico grande 28 cm / Rojo' } },
      ribbon: { name: 'D&R™ Cinta', line: 'Para que sea tuyo, incluso a oscuras.', story: 'Engánchala a la correa. Cybersigilism lleva líneas negras afiladas. Las lisas vienen en cuatro colores.', specs: [['Encaja en', 'Trabilla de la correa del Ravebag'], ['Colores', 'Rojo · Azul · Morado · Negro'], ['Edición', 'Cybersigilism']], optionName: 'Estilo', v: { Black: 'Negro', Red: 'Rojo', Blue: 'Azul', Purple: 'Morado' } },
      fan: { name: 'D&R™ Abanico', line: 'Aire, tres horas después de empezar el set.', story: 'Se pliega plano y se abre de golpe. Vive en el soporte del bolso hasta que la sala se calienta.', specs: [['Tamaño', '23 cm'], ['Plegado', 'Plano'], ['Colores', 'Rojo · Negro']], optionName: 'Color', v: { Red: 'Rojo', Black: 'Negro' } },
      'fan-large': { name: 'D&R™ Abanico grande', line: 'Más alcance. El mismo golpe.', story: 'Cinco centímetros más. Para las salas donde gotea el techo.', specs: [['Tamaño', '28 cm'], ['Plegado', 'Plano'], ['Colores', 'Rojo · Negro']], optionName: 'Color', v: { Red: 'Rojo', Black: 'Negro' } },
      bottlecap: { name: 'D&R™ Tapón', line: 'Tu bebida sigue siendo tuya.', story: 'Cierra la mayoría de botellas estándar. Nada se derrama en el bolso, nada entra en la botella.', specs: [['Encaja en', 'La mayoría de botellas estándar'], ['Cierre', 'Antigoteo'], ['Color', 'Negro']], optionName: 'Color', v: { Black: 'Negro' } },
      carabiner: { name: 'D&R™ Mosquetón', line: 'Engánchalo. Olvídalo.', story: 'Calavera, estrella o clásico. Cuelga del bolso o de la trabilla del cinturón. Solo decorativo, no para escalar.', specs: [['Formas', 'Calavera · Estrella · Clásico'], ['Uso', 'Decorativo, no para escalar']] },
      'tee-001': { name: 'D&R™ Camiseta 01', line: 'Vivamos, ya que hemos de morir.', story: 'Negra, gruesa, oversize. Gráfico en la espalda, marca en el pecho.', specs: [['Corte', 'Oversize'], ['Color', 'Negro'], ['Estampado', 'Espalda + pecho']], optionName: 'Talla' },
      'tee-002': { name: 'D&R™ Camiseta 02', line: 'Puesta a las 4. Sigue puesta a las 9.', story: 'Negra, gruesa, oversize. Gráfico en la espalda, marca en el pecho.', specs: [['Corte', 'Oversize'], ['Color', 'Negro'], ['Estampado', 'Espalda + pecho']], optionName: 'Talla' },
    },
    'pt-BR': {
      ravebag: { name: 'D&R™ Ravebag', line: 'Você não pensou nela nem uma vez. É essa a ideia.', story: 'Celular, chaves, cartão, água. Com você, sem atrapalhar, enquanto a pista se mexe. Vem com um leque e uma tampa na caixa.', specs: [['Capacidade', '± 1,3 L'], ['Medidas', '20 × 13 × 5 cm'], ['Alça', 'Ajustável'], ['Garrafa', 'Suporte embutido'], ['Na caixa', 'Bolsa · leque · tampa']], care: 'Limpe com um pano úmido. Deixe secar ao ar.', optionName: 'Leque', v: { 'Small fan 23 cm / Black': 'Leque pequeno 23 cm / Preto', 'Small fan 23 cm / Red': 'Leque pequeno 23 cm / Vermelho', 'Large fan 28 cm / Black': 'Leque grande 28 cm / Preto', 'Large fan 28 cm / Red': 'Leque grande 28 cm / Vermelho' } },
      ribbon: { name: 'D&R™ Fita', line: 'Pra ser sua, até no escuro.', story: 'Prenda na alça. A Cybersigilism tem traços pretos afiados. As lisas vêm em quatro cores.', specs: [['Encaixa em', 'Passante da alça da Ravebag'], ['Cores', 'Vermelho · Azul · Roxo · Preto'], ['Edição', 'Cybersigilism']], optionName: 'Estilo', v: { Black: 'Preto', Red: 'Vermelho', Blue: 'Azul', Purple: 'Roxo' } },
      fan: { name: 'D&R™ Leque', line: 'Ar, três horas depois do começo do set.', story: 'Dobra reto, abre num estalo. Fica no suporte da bolsa até a pista esquentar.', specs: [['Tamanho', '23 cm'], ['Dobrado', 'Reto'], ['Cores', 'Vermelho · Preto']], optionName: 'Cor', v: { Red: 'Vermelho', Black: 'Preto' } },
      'fan-large': { name: 'D&R™ Leque grande', line: 'Mais alcance. O mesmo estalo.', story: 'Cinco centímetros a mais. Pras pistas onde o teto pinga.', specs: [['Tamanho', '28 cm'], ['Dobrado', 'Reto'], ['Cores', 'Vermelho · Preto']], optionName: 'Cor', v: { Red: 'Vermelho', Black: 'Preto' } },
      bottlecap: { name: 'D&R™ Tampa', line: 'Sua bebida continua sendo sua.', story: 'Fecha a maioria das garrafas padrão. Nada vaza na bolsa, nada entra na garrafa.', specs: [['Encaixa em', 'A maioria das garrafas padrão'], ['Vedação', 'À prova de vazamento'], ['Cor', 'Preto']], optionName: 'Cor', v: { Black: 'Preto' } },
      carabiner: { name: 'D&R™ Mosquetão', line: 'Prenda. Esqueça.', story: 'Caveira, estrela ou clássico. Pendura na bolsa ou no passante do cinto. Só decorativo, não serve pra escalada.', specs: [['Formatos', 'Caveira · Estrela · Clássico'], ['Uso', 'Decorativo, não pra escalada']] },
      'tee-001': { name: 'D&R™ Camiseta 01', line: 'Vamos viver, já que temos que morrer.', story: 'Preta, pesada, oversized. Estampa nas costas, marca no peito.', specs: [['Modelagem', 'Oversized'], ['Cor', 'Preto'], ['Estampa', 'Costas + peito']], optionName: 'Tamanho' },
      'tee-002': { name: 'D&R™ Camiseta 02', line: 'Vestida às 4h. Ainda no corpo às 9h.', story: 'Preta, pesada, oversized. Estampa nas costas, marca no peito.', specs: [['Modelagem', 'Oversized'], ['Cor', 'Preto'], ['Estampa', 'Costas + peito']], optionName: 'Tamanho' },
    },
  };
  // Shown for English too: drop the "[TBD]" care text and the Shopify placeholder title.
  window.DR.products.forEach(p => {
    p._en = { name: p.name, line: p.line, story: p.story, cat: p.cat };
    const o = (P[lang] || {})[p.handle];
    if (!o) return;
    ['name', 'line', 'story', 'specs', 'optionName'].forEach(k => { if (o[k] != null) p[k] = o[k]; });
    if (o.care && p.care && !p.care.includes('TBD')) p.care = o.care;
    if (o.v) p.variants.forEach(v => { v.title = o.v[v.title] || v.title; });
  });

  /* ---------- FAQ ---------- */
  const F = {
    de: [
      ['Wie lange dauert die Lieferung?', 'Bestellungen werden innerhalb von 2 Werktagen bearbeitet. Danach dauert die Lieferung in ganz Europa 5 bis 8 Werktage. Verzögert sich etwas, informieren wir dich per E-Mail.'],
      ['Wann bekomme ich meine Sendungsnummer?', 'Innerhalb von 24 Stunden nach dem Versand, per E-Mail. Gib dem Paketdienst ein paar Stunden für das erste Update.'],
      ['Zahle ich Einfuhrgebühren oder zusätzliche Steuern?', 'Nicht innerhalb der EU. Alle Steuern sind im Produktpreis enthalten, nach dem Checkout kommt nichts dazu. Außerhalb der EU können Zölle oder lokale Steuern anfallen, die der Kunde trägt.'],
      ['Was kostet der Versand?', 'Das hängt von Gewicht, Größe und Ziel ab. Den genauen Betrag siehst du an der Kasse, bevor du zahlst.'],
      ['Was ist bei der Ravebag dabei?', 'Ein Fächer und ein Flaschenaufsatz sind bei jeder Bestellung gratis dabei.'],
      ['Kann ich etwas zurückgeben?', 'Ja. Du hast 14 Tage nach Erhalt, um eine Rückgabe anzufragen. Artikel müssen ungetragen oder unbenutzt sein, mit Etikett, in Originalverpackung und mit Kaufbeleg. Schreib an info@dreamandrave.com, wir schicken dir ein Rücksendeetikett und eine Anleitung. Rücksendungen ohne vorherige Anfrage werden nicht angenommen. Reduzierte Artikel und Gutscheine sind von der Rückgabe ausgeschlossen.'],
      ['Wann bekomme ich mein Geld zurück?', 'Sobald deine Rücksendung angekommen und freigegeben ist, geht die Erstattung innerhalb von 10 Werktagen auf deine ursprüngliche Zahlungsart. Deine Bank braucht eventuell etwas länger, um sie zu buchen.'],
      ['Kann ich gegen eine andere Farbe oder Größe tauschen?', 'Schick den Artikel zurück und bestell, sobald die Rückgabe angenommen ist, neu. Das ist der schnellste Weg.'],
      ['Meine Bestellung kam beschädigt, falsch oder gar nicht an.', 'Prüf deine Bestellung beim Eintreffen und melde dich sofort, wenn etwas nicht stimmt. Bei verlorenen oder beschädigten Paketen melde dich innerhalb von 7 Tagen nach dem geschätzten Liefertermin, dann eröffnen wir eine Reklamation beim Paketdienst.'],
      ['Wie erreiche ich euch?', 'Per E-Mail an info@dreamandrave.com oder per Nachricht auf Instagram oder TikTok an @dreamandraveofficial. Es antworten echte Menschen.'],
    ],
    fr: [
      ['Combien de temps prend la livraison ?', 'Les commandes sont traitées sous 2 jours ouvrés. Ensuite, la livraison prend 5 à 8 jours ouvrés en Europe. Si quelque chose retarde ta commande, on te prévient par e-mail.'],
      ['Quand est-ce que je reçois mon numéro de suivi ?', 'Dans les 24 heures après l’expédition, par e-mail. Laisse quelques heures au transporteur pour afficher la première mise à jour.'],
      ['Est-ce que je paie des frais d’importation ou des taxes en plus ?', 'Pas dans l’UE. Toutes les taxes sont incluses dans le prix et rien de plus n’est facturé après le paiement. Hors UE, des droits de douane ou taxes locales peuvent s’appliquer, à la charge du client.'],
      ['Combien coûte la livraison ?', 'Ça dépend du poids, de la taille et de la destination. Tu vois le montant exact au paiement, avant de payer.'],
      ['Qu’est-ce qui est inclus avec le Ravebag ?', 'Un éventail et un bouchon sont offerts avec chaque commande.'],
      ['Est-ce que je peux retourner un article ?', 'Oui. Tu as 14 jours après réception pour demander un retour. Les articles doivent être non portés ou non utilisés, avec étiquettes, dans leur emballage d’origine et avec une preuve d’achat. Écris à info@dreamandrave.com pour lancer le retour : on t’envoie une étiquette et les instructions. Les retours envoyés sans demande préalable ne sont pas acceptés. Les articles soldés et les cartes cadeaux ne peuvent pas être retournés.'],
      ['Quand est-ce que je suis remboursé ?', 'Une fois ton retour reçu et validé, le remboursement part sur ton moyen de paiement d’origine sous 10 jours ouvrés. Ta banque peut mettre un peu plus de temps à l’afficher.'],
      ['Est-ce que je peux échanger contre une autre couleur ou taille ?', 'Retourne l’article et, une fois le retour accepté, passe une nouvelle commande pour celui que tu veux. C’est le plus rapide.'],
      ['Ma commande est arrivée abîmée, erronée ou pas du tout.', 'Vérifie ta commande à réception et contacte-nous tout de suite si quelque chose ne va pas. Pour un colis perdu ou abîmé, écris-nous dans les 7 jours après la date de livraison estimée et on ouvre une réclamation auprès du transporteur.'],
      ['Comment vous joindre ?', 'Par e-mail à info@dreamandrave.com ou en message sur Instagram ou TikTok à @dreamandraveofficial. De vraies personnes te répondent.'],
    ],
    es: [
      ['¿Cuánto tarda la entrega?', 'Los pedidos se procesan en 2 días hábiles. Después, la entrega tarda de 5 a 8 días hábiles en Europa. Si algo retrasa tu pedido, te avisamos por email.'],
      ['¿Cuándo recibo mi número de seguimiento?', 'En las 24 horas siguientes al envío, por email. Dale unas horas al transportista para mostrar la primera actualización.'],
      ['¿Pago tasas de importación o impuestos extra?', 'No dentro de la UE. Todos los impuestos están incluidos en el precio y no se cobra nada más después del pago. Fuera de la UE pueden aplicarse aranceles o impuestos locales, a cargo del cliente.'],
      ['¿Cuánto cuesta el envío?', 'Depende del peso, el tamaño y el destino. Ves el importe exacto al pagar, antes de confirmar.'],
      ['¿Qué incluye el Ravebag?', 'Cada pedido incluye un abanico y un tapón gratis.'],
      ['¿Puedo devolver algo?', 'Sí. Tienes 14 días desde la entrega para pedir una devolución. Los artículos deben estar sin usar, con etiquetas, en su embalaje original y con comprobante de compra. Escribe a info@dreamandrave.com para empezar; te enviamos una etiqueta de devolución e instrucciones. No se aceptan devoluciones enviadas sin solicitud previa. Los artículos rebajados y las tarjetas regalo no se pueden devolver.'],
      ['¿Cuándo recibo el reembolso?', 'Cuando tu devolución llega y se aprueba, el reembolso vuelve a tu método de pago original en 10 días hábiles. Tu banco puede tardar algo más en reflejarlo.'],
      ['¿Puedo cambiarlo por otro color o talla?', 'Devuelve el artículo y, cuando se acepte la devolución, haz un pedido nuevo con el que quieres. Es la forma más rápida.'],
      ['Mi pedido llegó dañado, equivocado o no llegó.', 'Revisa tu pedido al recibirlo y escríbenos enseguida si algo no está bien. Si un paquete se pierde o llega dañado, avísanos en los 7 días siguientes a la fecha estimada de entrega y abrimos una reclamación con el transportista.'],
      ['¿Cómo os contacto?', 'Por email a info@dreamandrave.com o por mensaje en Instagram o TikTok a @dreamandraveofficial. Responden personas de verdad.'],
    ],
    'pt-BR': [
      ['Quanto tempo leva a entrega?', 'Os pedidos são processados em até 2 dias úteis. Depois disso, a entrega leva de 5 a 8 dias úteis na Europa. Se algo atrasar seu pedido, a gente avisa por e-mail.'],
      ['Quando recebo meu código de rastreio?', 'Em até 24 horas após o envio, por e-mail. Dê algumas horas para a transportadora mostrar a primeira atualização.'],
      ['Pago taxa de importação ou imposto extra?', 'Não dentro da UE. Todos os impostos estão incluídos no preço e nada a mais é cobrado depois do pagamento. Fora da UE, podem ser cobrados impostos alfandegários ou locais, pagos pelo cliente.'],
      ['Quanto custa o frete?', 'Depende do peso, do tamanho e do destino. Você vê o valor exato no checkout, antes de pagar.'],
      ['O que vem com a Ravebag?', 'Todo pedido leva um leque e uma tampa de brinde.'],
      ['Posso devolver um produto?', 'Sim. Você tem 14 dias após o recebimento para pedir a devolução. Os itens precisam estar sem uso, com etiqueta, na embalagem original e com comprovante de compra. Mande um e-mail para info@dreamandrave.com para começar; a gente envia a etiqueta de devolução e as instruções. Devoluções enviadas sem pedido prévio não são aceitas. Itens em promoção e vales-presente não podem ser devolvidos.'],
      ['Quando recebo o reembolso?', 'Quando a devolução chega e é aprovada, o reembolso volta para sua forma de pagamento original em até 10 dias úteis. Seu banco pode levar um pouco mais para mostrar.'],
      ['Posso trocar por outra cor ou tamanho?', 'Devolva o item e, quando a devolução for aceita, faça um novo pedido com o que você quer. É o jeito mais rápido.'],
      ['Meu pedido chegou danificado, errado ou não chegou.', 'Confira o pedido quando chegar e fale com a gente na hora se algo estiver errado. Para pacote perdido ou danificado, avise em até 7 dias após a data estimada de entrega e a gente abre uma reclamação com a transportadora.'],
      ['Como falo com vocês?', 'Por e-mail em info@dreamandrave.com ou por mensagem no Instagram ou TikTok em @dreamandraveofficial. Quem responde são pessoas de verdade.'],
    ],
  };
  if (F[lang]) window.DRcontent.faq = F[lang];

  /* ---------- reviews: shown in the page language; a note marks translated ones ---------- */
  const R = window.DRcontent.reviews; // English base, Dutch ones carry src: 'nl'
  const RT = {
    en: { 4: ['LOVE. THIS. BAG.', 'Honestly the best rave bag out there. Big enough, compartments 😍, fan holder, cap attached. Really beautiful. I haven’t taken anything else to a festival in years. Recommend 10/10'],
      9: ['Super happy with it! 🫶🏼', 'Really comfy, beautiful little bag. Lots of room for all your stuff. Nice design too. Never losing the cap again thanks to the cord attached to it. Top bag, and good quality. Great customer service and shipped the same day!'] },
    de: [
      ['Bombastische Ravebag', 'Tolle Qualität und stylisches Design! Das Produkt wirkt gut verarbeitet, fühlt sich stabil an, und die Liebe zum Detail ist beeindruckend. Sehr zufrieden mit dem Kauf. Dream & Rave kann ich auf jeden Fall empfehlen!'],
      ['Ich liebe die Tasche', 'Eigentlich zum Raven gekauft, aber sie ist so praktisch, gerade im Sommer, dass ich sie zu allem mitnehme. Sehr kompakt und gute Qualität. Danke, Dream and Rave'],
      ['Krasse Qualität & superschnelle Lieferung ✨', 'Hat nur eine Woche bis Nordirland gebraucht. Ich habe die Taschen mit orangem und lila Gurt für mich und meinen Partner gekauft, und die Qualität ist großartig: riesiger Stauraum innen und dazu ein Reißverschlussfach. Ich freu mich riesig, sie auf JEDEM RAVE zu tragen ❤️'],
      ['', 'Tolles Produkt. Die Tasche hat die perfekte Größe, nicht zu groß und nicht zu klein. Ich habe sie schon meinen Freunden empfohlen 👌🏼'],
      ['LIEBE. DIESE. TASCHE.', 'Ehrlich die beste Rave-Tasche, die es gibt. Groß genug, Innenfächer 😍, Halter für den Fächer, Deckel dran. Richtig schön. Ich nehme seit Jahren nichts anderes mehr mit auf Festivals. Empfehlung 10/10'],
      ['', 'Wunderbar! Der Kundenservice war super, sie haben mir auf Instagram geschrieben, dass die Taschen wieder da sind. Mein komplettes Set war in unter einer Woche von den Niederlanden in Deutschland. Ich bin sehr glücklich! Nur UPS war ein Chaos.'],
      ['Beste Tasche überhaupt', 'Die beste Rave-Tasche, die ich je hatte! Die ganze Nacht die Hände frei, und Taschendiebe hatten keine Chance, weil ich die Tasche vorne trug. Hat sich voll gelohnt. Glücklich'],
      ['In jeder Hinsicht perfekt', 'Bei dieser Tasche wurde wirklich an alles gedacht. Wegen des Preises war ich erst unsicher, aber sie ist jeden Cent wert'],
      ['Großartig!!! 😍', 'Ich habe zwei Rave-Taschen gekauft, die Qualität ist beeindruckend, das Paket kam pünktlich an, und bei Problemen oder Fragen erreichst du sie über verschiedene Kanäle, sie antworten superschnell und supergut. Sie sind wunderbar!!!'],
      ['Superglücklich damit! 🫶🏼', 'Super angenehme, schöne kleine Tasche. Viel Stauraum für all deinen Kram. Schönes Design. Den Deckel verlierst du dank der Kordel nie mehr. Top Tasche und gute Qualität. Super Kundenservice und noch am selben Tag verschickt!'],
    ],
    fr: [
      ['Un Ravebag bombastique', 'Super qualité et design stylé ! Le produit a l’air bien fini, il est solide et le souci du détail est impressionnant. Très content de mon achat. Je recommande Dream & Rave sans hésiter !'],
      ['J’adore le sac', 'Acheté au départ pour les raves, mais il est tellement pratique, surtout en été, que je le prends pour n’importe quelle sortie. Très compact et de bonne qualité. Merci Dream and Rave'],
      ['Qualité folle et livraison ultra rapide ✨', 'Arrivé en une semaine seulement en Irlande du Nord. J’ai pris les sacs à sangle orange et violette pour moi et mon partenaire, et la qualité est géniale : énormément de place à l’intérieur, plus une poche zippée. Trop hâte de les porter à CHAQUE RAVE ❤️'],
      ['', 'Super produit. Le sac a la taille parfaite, ni trop grand ni trop petit. Je l’ai déjà recommandé à mes amis 👌🏼'],
      ['J’ADORE. CE. SAC.', 'Honnêtement le meilleur sac de rave qui existe. Assez grand, des compartiments 😍, un porte-éventail, le bouchon attaché. Vraiment beau. Je n’emporte rien d’autre en festival depuis des années. Je recommande 10/10'],
      ['', 'Génial ! Le service client était top, ils m’ont écrit sur Instagram que les sacs étaient de retour en stock. J’ai reçu mon set complet en moins d’une semaine, des Pays-Bas à l’Allemagne. Je suis très contente ! Seul UPS a été une galère.'],
      ['Le meilleur sac de tous', 'Le meilleur sac de rave que j’ai jamais eu ! Les mains libres toute la nuit, et les pickpockets n’ont rien pu voler parce que je portais le sac devant moi. Un bon achat. Contente'],
      ['Parfait sur tous les plans', 'Ils ont vraiment pensé à tout avec ce sac. J’hésitais au début à cause du prix, mais il vaut chaque centime'],
      ['Génial !!! 😍', 'J’ai acheté deux sacs de rave, la qualité est impressionnante, le colis est arrivé à l’heure, et en cas de problème ou de question, tu peux les contacter sur plusieurs plateformes et ils répondent super vite et super bien. Ils sont géniaux !!!'],
      ['Trop contente ! 🫶🏼', 'Petit sac super agréable et beau. Plein de place pour toutes tes affaires. Joli design aussi. On ne perd plus jamais le bouchon grâce au cordon attaché. Top sac, et de bonne qualité. Service client au top et expédié le jour même !'],
    ],
    es: [
      ['Ravebag bombástico', '¡Gran calidad y diseño con estilo! El producto se ve bien hecho, se siente resistente y la atención al detalle impresiona. Muy contento con la compra. ¡Recomiendo Dream & Rave sin duda!'],
      ['Me encanta el bolso', 'Lo compré para ir de rave, pero es tan práctico, sobre todo en verano, que lo llevo a cualquier plan. Muy compacto y de buena calidad. Gracias, Dream and Rave'],
      ['Calidad brutal y llegada rapidísima ✨', 'Tardó solo una semana en llegar a Irlanda del Norte. Compré los bolsos con correa naranja y morada para mi pareja y para mí, y la calidad es increíble: muchísimo espacio dentro y además un bolsillo con cremallera. Con muchísimas ganas de llevarlos a CADA RAVE ❤️'],
      ['', 'Gran producto. El bolso tiene el tamaño perfecto, ni muy grande ni muy pequeño. Ya se lo he recomendado a mis amigos 👌🏼'],
      ['AMO. ESTE. BOLSO.', 'Sinceramente, el mejor bolso de rave que hay. Lo bastante grande, compartimentos 😍, soporte para el abanico, tapón incluido. Precioso. Hace años que no llevo otra cosa a un festival. Lo recomiendo 10/10'],
      ['', '¡Maravilloso! La atención al cliente fue genial, me escribieron por Instagram para avisarme de que los bolsos volvían a estar en stock. Recibí mi set completo en menos de una semana, de los Países Bajos a Alemania. ¡Estoy muy contenta! Solo UPS fue un desastre.'],
      ['El mejor bolso del mundo', '¡El mejor bolso de rave que he tenido! Manos libres toda la noche, y los carteristas no pudieron robarme nada porque lo llevaba delante. Una buena compra. Feliz'],
      ['Perfecto en todo', 'Han pensado literalmente en todo con este bolso. Al principio dudaba por el precio, pero vale cada céntimo'],
      ['¡¡¡Increíble!!! 😍', 'He comprado dos bolsos de rave, la calidad es impresionante, el paquete llegó a tiempo y, si tienes cualquier problema o duda, puedes contactarles por varias plataformas y responden súper rápido y súper bien. ¡¡¡Son maravillosos!!!'],
      ['¡Súper contenta! 🫶🏼', 'Bolsito súper cómodo y bonito. Mucho espacio para todas tus cosas. Diseño chulo también. Ya no pierdes nunca el tapón gracias al cordón que lleva. Bolso top y de buena calidad. ¡Atención al cliente genial y enviado el mismo día!'],
    ],
    'pt-BR': [
      ['Ravebag bombástica', 'Ótima qualidade e design estiloso! O produto parece bem-feito, é resistente e a atenção aos detalhes impressiona. Muito feliz com a compra. Recomendo a Dream & Rave com certeza!'],
      ['Amo a bolsa', 'Comprei pra rave, mas é tão prática, principalmente no verão, que levo pra qualquer rolê. Bem compacta e de boa qualidade. Valeu, Dream and Rave'],
      ['Qualidade absurda e entrega super rápida ✨', 'Levou só uma semana pra chegar na Irlanda do Norte. Comprei as bolsas com alça laranja e roxa pra mim e pro meu parceiro, e a qualidade é incrível: muito espaço dentro e ainda um bolso com zíper. Ansiosa pra usar em TODA RAVE ❤️'],
      ['', 'Ótimo produto. A bolsa tem o tamanho perfeito, nem grande nem pequena demais. Já recomendei pros meus amigos 👌🏼'],
      ['AMO. ESSA. BOLSA.', 'Sinceramente, a melhor bolsa de rave que existe. Grande o suficiente, compartimentos 😍, suporte pro leque, tampa presa. Muito linda. Há anos não levo outra coisa pra festival. Recomendo 10/10'],
      ['', 'Maravilhoso! O atendimento foi ótimo, me avisaram pelo Instagram que as bolsas tinham voltado ao estoque. Recebi meu kit completo em menos de uma semana, da Holanda pra Alemanha. Estou muito feliz! Só a UPS que foi uma bagunça.'],
      ['Melhor bolsa de todas', 'A melhor bolsa de rave que já tive! Mãos livres a noite toda, e os batedores de carteira não tiveram chance porque eu estava com a bolsa na frente. Valeu a compra. Feliz'],
      ['Perfeita em tudo', 'Pensaram literalmente em tudo nessa bolsa. No começo fiquei em dúvida pelo preço, mas vale cada centavo'],
      ['Incrível!!! 😍', 'Comprei duas bolsas de rave, a qualidade impressiona, o pacote chegou no prazo e, se você tiver qualquer problema ou dúvida, dá pra falar com eles em várias plataformas e respondem super rápido e super bem. Eles são maravilhosos!!!'],
      ['Super feliz com ela! 🫶🏼', 'Bolsinha super confortável e bonita. Muito espaço pra todas as suas coisas. Design legal também. Nunca mais perde a tampa, graças ao cordão preso nela. Bolsa top e de boa qualidade. Atendimento excelente e enviada no mesmo dia!'],
    ],
  };
  const tr = RT[lang];
  R.forEach((r, i) => {
    const src = r.src || 'en';
    const hit = Array.isArray(tr) ? tr[i] : (tr && tr[i]);
    if (src !== lang && hit) { r.t = hit[0]; r.b = hit[1]; r.from = src; }
  });
})();
