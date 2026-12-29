export type CategoryId = 'shirts' | 'outerwear' | 'pants' | 'accessories';
export type Category = { id: CategoryId; title: string; countLabel: string; note: string };
export type Product = {
  id: string; name: string; category: CategoryId; price: number; stock: number;
  description: string; sizes: string[]; sideImage: string; frontImage: string;
  colour: string; badge?: string; hidden?: boolean; rackImage?: string; spotlightImage?: string;
  condition?: 'Like New' | 'Excellent' | 'Good' | 'Vintage Character';
  material?: string; measurements?: string; fitNotes?: string;
};
export const categories: Category[] = [
  { id: 'shirts', title: 'Clothes', countLabel: '01 / 04', note: 'Everyday essentials and standout clothing.' },
  { id: 'outerwear', title: 'Footwear', countLabel: '02 / 04', note: 'The right pair changes the whole look.' },
  { id: 'pants', title: 'Pants', countLabel: '03 / 04', note: 'Denim, trousers and considered everyday bottoms.' },
  { id: 'accessories', title: 'Accessories', countLabel: '04 / 04', note: 'Watches and bags that complete the look.' },
];
const svgData = (svg: string) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
function art(category: CategoryId, index: number, side: boolean, artKind?: 'bag') {
  const gold = '#D6B77A', ivory = '#F4F0E8', base = ['#39332E','#66594A','#25292B','#81715D'][index % 4];
  let product = '';
  if (artKind === 'bag') product = '<path d=\"M123 158Q123 145 138 145h124q15 0 15 15v150q0 20-20 20H143q-20 0-20-20Z\" fill=\"'+base+'\" stroke=\"'+gold+'\" stroke-width=\"5\"/><path d=\"M160 157v-22q0-43 40-43t40 43v22\" fill=\"none\" stroke=\"'+gold+'\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M165 218h70\" stroke=\"'+ivory+'\" stroke-opacity=\".7\" stroke-width=\"4\"/><circle cx=\"200\" cy=\"239\" r=\"5\" fill=\"'+gold+'\"/>';
  else if (category === 'shirts') product = '<path d="M145 112 178 82 200 101 222 82 255 112 290 157 260 180 244 158 244 330 156 330 156 158 140 180 110 157Z" fill="'+base+'" stroke="'+gold+'" stroke-width="3"/><path d="M178 82 190 112 200 101 210 112 222 82M200 101v229" fill="none" stroke="'+ivory+'" stroke-opacity=".65" stroke-width="3"/>';
  else if (category === 'outerwear') product = '<path d="M85 246Q95 205 145 190L252 174Q283 174 300 204L322 248Q329 265 310 272L102 296Q73 293 85 246Z" fill="'+base+'" stroke="'+gold+'" stroke-width="4"/><path d="M145 190Q157 235 177 258L312 241M95 263l214-24M120 292l22 22h160l25-35" fill="none" stroke="'+ivory+'" stroke-opacity=".7" stroke-width="5"/><path d="M183 211l20 44" stroke="'+gold+'" stroke-width="7"/>';
  else if (category === 'pants') product = '<path d="M125 158Q200 120 275 158L292 302Q200 333 108 302Z" fill="'+base+'" stroke="'+gold+'" stroke-width="4"/><path d="M125 158Q200 191 275 158M108 302l92-20 92 20M200 181v102" fill="none" stroke="'+ivory+'" stroke-opacity=".7" stroke-width="4"/><path d="M148 173v42m104-42v42" stroke="'+gold+'" stroke-width="5"/>';
  else product = '<circle cx="200" cy="225" r="82" fill="'+base+'" stroke="'+gold+'" stroke-width="5"/><path d="M177 143 169 74h62l-8 69m-46 164-8 69h62l-8-69" fill="'+base+'" stroke="'+gold+'" stroke-width="5"/><circle cx="200" cy="225" r="62" fill="#111" stroke="'+ivory+'" stroke-opacity=".75" stroke-width="3"/><path d="M200 179v47l31 18" stroke="'+gold+'" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="200" cy="225" r="5" fill="'+gold+'"/>';
  const offset = side ? 'translate(12 0) scale(.94)' : '';
  return svgData('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><radialGradient id="bg"><stop stop-color="#39332E"/><stop offset="1" stop-color="#11100F"/></radialGradient><linearGradient id="shine"><stop stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="400" height="400" fill="url(#bg)"/><circle cx="200" cy="190" r="145" fill="none" stroke="'+gold+'" stroke-opacity=".12"/><path d="M35 340h330" stroke="'+gold+'" stroke-opacity=".22"/><g transform="'+offset+'">'+product+'</g><path d="M0 0h400v400H0z" fill="url(#shine)"/></svg>');
}
type SeedInput = Omit<Product, 'sideImage' | 'frontImage'> & { artIndex: number; artKind?: 'bag' };
const items: SeedInput[] = [
  { id:'cloth-01',name:'Essential Oversized Tee',category:'shirts',price:28000,stock:2,description:'A clean everyday staple with a relaxed silhouette. Illustrative preview item; final availability and pricing to be confirmed.',sizes:['S','M','L','XL'],colour:'Jet black',badge:'Preview item',artIndex:0 },
  { id:'cloth-02',name:'Premium Cotton Shirt',category:'shirts',price:42000,stock:2,description:'A versatile shirt with a considered cut, suited to dressed-up and off-duty looks. Illustrative preview item.',sizes:['M','L','XL'],colour:'Warm ivory',badge:'Preview item',artIndex:1 },
  { id:'cloth-03',name:'Everyday Co-ord Set',category:'shirts',price:65000,stock:1,description:'An easy coordinated look with a modern, relaxed finish. Illustrative preview item.',sizes:['S','M','L'],colour:'Stone',badge:'Preview item',artIndex:2 },
  { id:'shoe-01',name:'Classic Leather Sneaker',category:'outerwear',price:85000,stock:1,description:'A versatile low-profile sneaker for everyday rotation. Illustrative preview item; final availability and pricing to be confirmed.',sizes:['40','41','42','43','44'],colour:'Black / white',badge:'Preview item',artIndex:3 },
  { id:'shoe-02',name:'Minimal Runner',category:'outerwear',price:95000,stock:1,description:'A contemporary runner with a clean profile and easy styling potential. Illustrative preview item.',sizes:['40','41','42','43','44'],colour:'Neutral',badge:'Preview item',artIndex:4 },
  { id:'shoe-03',name:'Everyday Loafer',category:'outerwear',price:110000,stock:1,description:'A sharper option for occasions that call for a more polished finish. Illustrative preview item.',sizes:['40','41','42','43'],colour:'Espresso',badge:'Preview item',artIndex:5 },
  { id:'pant-01',name:'Straight Leg Denim',category:'pants',price:18000,stock:5,description:'A classic straight-leg profile with a comfortable rise. The no-brainer pair that works with almost anything. Illustrative preview item; final availability and pricing to be confirmed.',sizes:['28','30','32','34'],colour:'Indigo',badge:'Preview item',artIndex:12 },
  { id:'pant-02',name:'Utility Cargo Trouser',category:'pants',price:16500,stock:3,description:'A relaxed utility cut with functional pockets and a clean drape. Built for movement, styled for the street. Illustrative preview item; final availability and pricing to be confirmed.',sizes:['30','32','34','36'],colour:'Moss',badge:'Preview item',artIndex:13 },
  { id:'pant-03',name:'Everyday Pleated Trouser',category:'pants',price:17500,stock:2,description:'A smarter relaxed trouser with a soft pleat and a flattering straight line. Dress it up or down. Illustrative preview item; final availability and pricing to be confirmed.',sizes:['30','32','34'],colour:'Charcoal',badge:'Preview item',artIndex:14 },
  { id:'pant-04',name:'Relaxed Chino',category:'pants',price:13000,stock:4,description:'A straightforward chino in a wearable neutral. Easy on the body and easy to style. Illustrative preview item; final availability and pricing to be confirmed.',sizes:['28','30','32','34'],colour:'Sand',badge:'Preview item',artIndex:15 },
  { id:'pant-05',name:'Wide Leg Work Trouser',category:'pants',price:17000,stock:2,description:'A roomier cut with a clean line and a little extra movement. Comfortable without losing its shape. Illustrative preview item; final availability and pricing to be confirmed.',sizes:['30','32','34'],colour:'Deep olive',badge:'Preview item',artIndex:16 },
  { id:'watch-01',name:'Minimal Steel Watch',category:'accessories',price:180000,stock:1,description:'A clean dial and timeless metal finish. Illustrative preview item; final availability and pricing to be confirmed.',sizes:['OS'],colour:'Silver',badge:'Preview item',artIndex:9 },
  { id:'watch-02',name:'Classic Dress Watch',category:'accessories',price:220000,stock:1,description:'A refined watch concept for a more formal look. Illustrative preview item.',sizes:['OS'],colour:'Gold / black',badge:'Preview item',artIndex:10 },
  { id:'watch-03',name:'Everyday Chronograph',category:'accessories',price:250000,stock:1,description:'A bold everyday timepiece with a sport-inspired profile. Illustrative preview item.',sizes:['OS'],colour:'Black / steel',badge:'Preview item',artIndex:11 },
  { id:'bag-01',name:'Structured Everyday Bag',category:'accessories',price:120000,stock:1,description:'A structured carry piece designed to work from day to evening. Illustrative preview item; final availability and pricing to be confirmed.',sizes:['OS'],colour:'Black',badge:'Preview item',artIndex:6,artKind:'bag' },
  { id:'bag-02',name:'Weekend Carryall',category:'accessories',price:95000,stock:1,description:'A practical, spacious bag with a refined everyday look. Illustrative preview item.',sizes:['OS'],colour:'Cocoa',badge:'Preview item',artIndex:7,artKind:'bag' },
  { id:'bag-03',name:'Classic Shoulder Bag',category:'accessories',price:85000,stock:1,description:'A compact shoulder bag that adds a considered finishing touch. Illustrative preview item.',sizes:['OS'],colour:'Tan',badge:'Preview item',artIndex:8,artKind:'bag' },
];
export const seedProducts: Product[] = items.map(({ artIndex, artKind, ...product }) => ({
  ...product, sideImage: art(product.category, artIndex, true, artKind), frontImage: art(product.category, artIndex, false, artKind), hidden: false,
}));
export const sideAsset = (p: Product) => p.sideImage || p.rackImage || p.frontImage || p.spotlightImage || '';
export const frontAsset = (p: Product) => p.frontImage || p.spotlightImage || p.sideImage || p.rackImage || '';
export const formatPrice = (amount: number) => '₦' + amount.toLocaleString('en-NG');
