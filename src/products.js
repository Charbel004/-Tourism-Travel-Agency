
const products = [
  { id: 1, name: 'Thailand Adventure Backpack', price: '50', description: 'Perfect for hiking and exploring Thailand’s jungle trails.', image: 'assets/img/back4.jpg' },
  { id: 2, name: 'Malaysia Beach Towel', price: '20', description: 'Ideal for lounging at Langkawi or Penang’s sunny beaches.', image: 'assets/img/towel1.jpg' },
  { id: 3, name: 'Indonesia Jungle Boots', price: '75', description: 'Essential for trekking through Indonesia’s rainforests and volcanoes.', image: 'assets/img/indoboots.jpg' },
  { id: 4, name: 'Phuket Beach Hat', price: '25', description: 'Stylish and protective for sunny days in Phuket.', image: 'assets/img/phuket6.jpg' },
  { id: 5, name: 'Bali Sarong', price: '15', description: 'Comfortable and lightweight for visiting temples in Bali.', image: 'assets/img/sarong2.jpg' },
  { id: 6, name: 'Jingdezhen Porcelain', price: '10', description: 'Ideal for adding a touch of elegance to your home with timeless, handcrafted artistry.', image: 'assets/img/porc4.jpg' },
  { id: 7, name: 'Penang Spice Kit', price: '30', description: 'Taste the flavors of Malaysia with this authentic spice kit.', image: 'assets/img/spice.jpg' },
  { id: 8, name: 'Chiang Mai Elephant Plushie', price: '20', description: 'A cute souvenir to remember your visit to Chiang Mai’s elephant sanctuaries.', image: 'assets/img/plush.jpg' },
  { id: 9, name: 'Singapore Travel Adapter', price: '10', description: 'Essential for your electrical gadgets while traveling in Southeast Asia.', image: 'assets/img/adapter.jpg' },
  { id: 10, name: 'Langkawi Sunglasses', price: '35', description: 'Stylish shades perfect for beach adventures in Langkawi.', image: 'assets/img/sun.jpg' },
  { id: 11, name: 'Kuala Lumpur City Tour Ticket', price: '45', description: 'Explore Kuala Lumpur’s iconic sights like Petronas Towers.', image: 'assets/img/ticket1.png' },
  { id: 12, name: 'Tropical Island Beach Shorts', price: '22', description: 'Perfect for island-hopping in Indonesia or Thailand.', image: 'assets/img/shorts1.jpg' },
  { id: 13, name: 'Bali Yoga Mat', price: '28', description: 'Ideal for a peaceful yoga session by the beach.', image: 'assets/img/mat.jpg' },
  { id: 14, name: 'Lacquerware Art', price: '12', description: 'Ideal for bringing vibrant cultural charm to your decor with unique, handcrafted designs.', image: 'assets/img/lav.jpg' },
  { id: 15, name: 'Pineapple Cakes', price: '5', description: 'Ideal for sharing a taste of Taiwan’s sweet traditions with friends and family.', image: 'assets/img/cake3.jpg' },
].map(product => ({
  ...product,
  price: Number(product.price)
}));

export default products;