/* D&R catalog. Source: Shopify store (dreamandrave.com/products.json), Dec 2026.
   Variant ids are live Shopify ids: checkout goes through Shopify cart permalinks.
   Copy marked [TBD] needs client confirmation. */
const CDN = 'https://cdn.shopify.com/s/files/1/0788/4596/8707/files/';
const L = n => '/assets/media/' + n + '.webp';
const THEME = 'https://dreamandrave.com/cdn/shop/t/36/assets/';
window.DR = {
  shop: 'https://dreamandrave.com',
  img: (src, w = 900) => src + (src.includes('?') ? '&' : '?') + 'width=' + w,
  media: {
    heroVideo: 'https://cdn.shopify.com/videos/c/o/v/3a133ad6753440e9aa7b53fcb7de7494.mov',
    heroPoster: THEME + 'dr-img16.jpg',
    lifestyle: THEME + 'dr-lifestyle2.jpg',
    bottle: THEME + 'dr-bottle.jpg',
    bag: CDN + 'Tas_hd.jpg',
    logo: 'https://dreamandrave.com/cdn/shop/files/LOGO.png',
    floor: ['IMG_6976.png','IMG_6983.png','IMG_6974.png','IMG_6984.png','IMG_6981.png','IMG_6978.png','IMG_6980.png','IMG_6979.png'].map(f => 'https://dreamandrave.com/cdn/shop/files/' + f)
  },
  products: [
    {
      handle: 'ravebag', shopifyHandle: 'd-r™-rave-bundle', cat: 'bags', label: 'DROP 001', name: 'D&R™ Ravebag', price: 39.95,
      line: 'Didn’t think about it once. That’s the point.',
      story: 'Phone, keys, card, water. On you, out of the way, while the room moves. Comes with a fan and a bottlecap in the box.',
      specs: [['Capacity','± 1.3 L'],['Size','20 × 13 × 5 cm'],['Strap','Adjustable'],['Bottle','Built-in holder'],['In the box','Bag · fan · bottlecap']],
      care: 'Wipe clean with a damp cloth. Air dry.',
      optionName: 'Fan',
      variants: [
        { id: 54768329556291, title: 'Small fan 23 cm / Black', price: 39.95 },
        { id: 54768379658563, title: 'Small fan 23 cm / Red', price: 39.95 },
        { id: 54768329589059, title: 'Large fan 28 cm / Black', price: 43.95 },
        { id: 54768379691331, title: 'Large fan 28 cm / Red', price: 43.95 }
      ],
      images: ['p-ravebag','bag-back','bag-jacket','bag-detail','bag-bottle','bag-worn'].map(L)
    },
    {
      handle: 'ribbon', shopifyHandle: 'color-keychain', cat: 'accessories', label: 'NEW', isNew: true, name: 'D&R™ Ribbon', price: 3.95,
      line: 'So it’s yours in the dark.',
      story: 'Clip it to the strap. Cybersigilism carries sharp black linework. The plain ones come in four colours.',
      specs: [['Fits','Ravebag strap loop'],['Colours','Red · Blue · Purple · Black'],['Edition','Cybersigilism']],
      care: '[TBD: material and care]',
      optionName: 'Style',
      variants: [
        { id: 54992936337731, title: 'Cybersigilism', price: 4.95 },
        { id: 53876962656579, title: 'Black', price: 3.95 },
        { id: 48237365526851, title: 'Red', price: 3.95, soldOut: true },
        { id: 48237365559619, title: 'Blue', price: 3.95, soldOut: true },
        { id: 48237365625155, title: 'Purple', price: 3.95, soldOut: true }
      ],
      images: [L('p-ribbon')].concat(['Zwarte_tribale_sleutelkoord_met_karabijnhaak_97ff5b8d-7038-4e00-a78c-5bdc375d55cb.png','ChatGPT_Image_18_feb_2026_16_20_26.png','rood.jpg','tas_nieuw_logo_met_blauw_lintje.jpg','paars.jpg'].map(f => CDN + f))
    },
    {
      handle: 'fan', shopifyHandle: 'd-r™-fan-red', cat: 'accessories', label: 'SECTOR 02', name: 'D&R™ Fan', price: 4.95,
      line: 'Air, three hours into the set.',
      story: 'Folds flat, snaps open. Lives in the bag’s fan holder until the room gets hot.',
      specs: [['Size','23 cm'],['Fold','Flat'],['Colours','Red · Black']],
      care: '[TBD: material and care]',
      optionName: 'Colour',
      variants: [ { id: 54093535576387, title: 'Red', price: 4.95 }, { id: 54093535609155, title: 'Black', price: 4.95 } ],
      images: [L('p-fan'), L('fan-motion')].concat(['WhatsApp_Image_2025-12-29_at_13.57.40.jpg','waaier_4f0e44b0-c10f-4117-b5e2-f8d5234a9d8b.jpg'].map(f => CDN + f))
    },
    {
      handle: 'fan-large', shopifyHandle: 'd-r™-fans-copy', cat: 'accessories', label: 'SECTOR 02', name: 'D&R™ Fan Large', price: 7.95,
      line: 'More reach. Same snap.',
      story: 'Five centimetres more. For the rooms where the ceiling drips.',
      specs: [['Size','28 cm'],['Fold','Flat'],['Colours','Red · Black']],
      care: '[TBD: material and care]',
      optionName: 'Colour',
      variants: [ { id: 54768136454467, title: 'Red', price: 7.95 }, { id: 54768136487235, title: 'Black', price: 7.95 } ],
      images: [L('p-fan-large')].concat(['ChatGPTImage25aug2026_19_48_27.png','ChatGPTImage25aug2026_19_48_38.png'].map(f => CDN + f))
    },
    {
      handle: 'bottlecap', shopifyHandle: 'dream-rave™-universal-bottlecap', cat: 'accessories', label: 'SECTOR 03', name: 'D&R™ Bottlecap', price: 4.95,
      line: 'Your drink stays your drink.',
      story: 'Seals most standard bottles. Nothing spills in the bag, nothing gets in the bottle.',
      specs: [['Fits','Most standard bottles'],['Seal','Leak-proof'],['Colour','Black']],
      care: '[TBD: material and care]',
      optionName: 'Colour',
      variants: [ { id: 54788976509251, title: 'Black', price: 4.95 } ],
      images: [L('p-bottlecap'), CDN + 'dop.jpg']
    },
    {
      handle: 'carabiner', shopifyHandle: 'd-r™-carabiner', cat: 'accessories', label: 'SECTOR 03', name: 'D&R™ Carabiner', price: 4.50,
      line: 'Clip it. Forget it.',
      story: 'Skull, star or classic. Hangs off the bag or the belt loop. Decorative only, not for climbing.',
      specs: [['Shapes','Skull · Star · Classic'],['Use','Decorative, not for climbing']],
      care: '[TBD: material and care]',
      optionName: null,
      variants: [ { id: 54093622051139, title: 'Default', price: 4.50 } ],
      images: [L('p-carabiner'), CDN + 'WhatsApp_Image_2026-01-19_at_10.40.48_86e37ceb-f0c2-4b03-be8b-df602c89b5e8.jpg']
    },
    {
      handle: 'tee-001', cat: 'clothes', label: 'DROP 002', isNew: true, name: 'D&R™ Tee 01', price: null,
      line: 'Let us live, since we must die.', story: 'Black, heavy, oversized. Graphic on the back, mark on the chest.', specs: [['Fit','Oversized'],['Colour','Black'],['Print','Back + chest']], care: '[TBD]', optionName: 'Size', variants: [], images: [L('p-tee1'), L('p-tee-front')]
    },
    {
      handle: 'tee-002', cat: 'clothes', label: 'DROP 002', isNew: true, name: 'D&R™ Tee 02', price: null,
      line: 'Worn at 4am. Still on at 9.', story: 'Black, heavy, oversized. Graphic on the back, mark on the chest.', specs: [['Fit','Oversized'],['Colour','Black'],['Print','Back + chest']], care: '[TBD]', optionName: 'Size', variants: [], images: [L('p-tee2'), L('p-tee-front')]
    }
  ]
};
