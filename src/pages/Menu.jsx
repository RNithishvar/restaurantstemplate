import React, { useState } from 'react';
import Footer from '../components/Footer';

const menuItems = [
  {
    id: 'chef-special',
    name: 'Saffron Infused Scallops',
    description: 'Pan-seared to perfection, resting on a bed of creamy parsnip purée, drizzled with a rich saffron and white wine reduction, finished with micro herbs.',
    price: '$38.00',
    badge: "Chef's Special",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6IW4YrB6hWRC_7KN9FV_AUF4q6wbV_AccXgrlWf4ln55EL3AyYF_2x51pYu2Z5nI2aIXSdhU5SlMeiCIpG2sosHwi6hXi-Kd7Dix0Zu4u6M1ksEqKY818eh0tbx5-XQJ5etAMMIV9GxY_ZDUN9hBWDViNjPHIF-hUQI65mIk5xaXhVB4jDtF_6Rw_ardxrRklB4-NEQ8vC8USvhOhXSd6ye-WVlc4XOcpaT0caBAlwdw0DIw6xmE',
    featured: true,
  },
  {
    id: 'margherita',
    name: 'Artisan Margherita',
    description: 'San Marzano tomatoes, fresh mozzarella di bufala, basil, and extra virgin olive oil on a sourdough crust.',
    price: '$22.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaTm6yeJx1JHF4lVc5p6Sv2QkShRyE3FeVZStIGfwrHr8damAtATb9J1xI2BvWc2li6O1hjQZRrvOJAJ8W8_Qd8kaXzkCn0H8rk8o4d6vdgtlG4sU0IGeENy8MLjDjZxATOZLDdbc3YDemNyCSvljQjuWuZHXG1o_PT9nkEJoKAnIBmFlRt-IqSW52Kj7E6RXlrAk3MfQPCvAev6xhGaxDk95pfRuDCc0PpHjzARynoHySMZ7sE9Y',
  },
  {
    id: 'tikka',
    name: 'Heritage Chicken Tikka',
    description: 'Tender marinated chicken smoked in a clay oven, simmered in a velvety, spiced tomato and fenugreek gravy.',
    price: '$26.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyPePtOdeHHuwIT-alUZJECWWDAoLATCzcclCQIx5R5WeadZ_BPN1u_hAaQZR0c1Q7am8hpElayTv65b0uqi4zZkm9OfT5bc5l2r0JWlGflOjyGdWf-p1ZfzP-KvJLVcUNKlcKrDg2GFctCID3s8eLOaaGIlktC1REAxRWuy191_g2FDCTen6_NJnV2ujf4JqVH0JDga6qDLOje509emjg-Bep3wNoi7fV8Z1mu2ApfpaozgVeVO4',
  },
  {
    id: 'calamari',
    name: 'Crispy Calamari',
    description: 'Lightly dusted in semolina and flash-fried, served with smoked paprika aioli and charred lemon.',
    price: '$18.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjn2RzhXN2-7fxzyOp_MTcLk4t352bjI--Bv8IrvAY5OewkXF3Hu26EiWdGUaOxFFbn_b0tYH1lxt5KbhLH1CXUV6CIWKBKge3_lfBAj3bqyfj5y5YTKbjDJdoquom97vsTPzdRkjNf5wEW5ILm7VAEcK7dyGPAtyabK_Dd7p2ystVg7lNIDlB9Bzqo2788XdwO2_UiSNuSk0g55JBQ_AWxrAphzoCapjynufJurulvy94uAml-44',
  },
];

const filters = ['Popular', "Chef's Special", 'Vegetarian', 'Non-Veg'];
const categories = ['All', 'Starters', 'Pizza', 'Pasta', 'Desserts'];

export default function Menu() {
  const [activeFilter, setActiveFilter] = useState('Popular');
  const [activeCategory, setActiveCategory] = useState('All');

  const featured = menuItems.filter(item => item.featured);
  const standard = menuItems.filter(item => !item.featured);

  return (
    <>
      <main className="flex-grow pt-[120px] pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Hero/Introduction */}
        <section className="text-center mb-16 md:mb-24">
          <h1 className="font-display-lg text-display-lg text-on-surface mb-4">Explore Our Menu</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Made fresh. Served with passion. Experience culinary artistry in every bite.</p>
        </section>

        {/* Search & Filters */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="relative w-full md:w-1/3 group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">search</span>
              <input className="w-full bg-[#1A1A1A] border-b border-transparent focus:border-primary text-on-surface pl-12 pr-4 py-3 outline-none transition-all duration-300 placeholder-on-surface-variant font-body-md" placeholder="Search dishes..." type="text" />
            </div>
            <div className="flex flex-wrap gap-3 justify-center md:justify-end w-full md:w-2/3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={
                    activeFilter === filter
                      ? 'px-6 py-2 rounded-full bg-primary-container text-on-primary-container font-label-caps text-label-caps transition-all'
                      : 'px-6 py-2 rounded-full bg-[#1A1A1A] text-on-surface hover:bg-surface-variant transition-all font-label-caps text-label-caps border border-white/10'
                  }
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Category Navigation */}
        <nav className="mb-16 border-b border-white/10">
          <ul className="flex gap-8 overflow-x-auto hide-scrollbar pb-4">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => setActiveCategory(cat)}
                  className={
                    activeCategory === cat
                      ? 'font-headline-sm text-headline-sm text-primary border-b-2 border-primary pb-4 whitespace-nowrap'
                      : 'font-headline-sm text-headline-sm text-on-surface-variant hover:text-primary transition-colors pb-4 whitespace-nowrap'
                  }
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Menu Grid */}
        <section className="space-y-section-gap">
          {/* Chef's Special (Immersive 2-column) */}
          {featured.map((item) => (
            <div key={item.id} className="grid grid-cols-1 lg:grid-cols-2 gap-gutter bento-card rounded-[2rem] overflow-hidden group">
              <div className="h-[400px] lg:h-auto overflow-hidden relative">
                <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" alt={item.name} src={item.image} />
                <div className="absolute top-6 left-6 bg-primary-container text-on-primary-container px-4 py-1 rounded-full font-label-caps text-label-caps shadow-lg z-10 backdrop-blur-sm bg-opacity-90">
                  {item.badge}
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 className="font-display-lg text-headline-md md:text-display-lg text-on-surface mb-4">{item.name}</h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 line-clamp-3">{item.description}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="font-label-caps text-label-caps text-primary tracking-widest text-lg">{item.price}</span>
                  <button className="bg-primary-container text-on-primary-container px-8 py-3 rounded-full font-body-md flex items-center gap-2 hover:bg-primary transition-colors">
                    <span className="material-symbols-outlined text-sm">add</span> Add to Order
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Standard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {standard.map((item) => (
              <div key={item.id} className="bento-card rounded-2xl overflow-hidden p-4 flex flex-col group h-full">
                <div className="rounded-xl overflow-hidden mb-6 h-64 relative">
                  <img className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" alt={item.name} src={item.image} />
                </div>
                <div className="flex-grow flex flex-col">
                  <h3 className="font-headline-md text-headline-sm text-on-surface mb-2">{item.name}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 line-clamp-2">{item.description}</p>
                  <div className="flex justify-between items-center mt-auto border-t border-white/5 pt-4">
                    <span className="font-label-caps text-label-caps text-on-surface-variant tracking-wider">{item.price}</span>
                    <button className="w-10 h-10 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-primary-container hover:text-on-primary-container hover:border-transparent transition-all">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-8">
            <button className="px-8 py-3 rounded-full border border-outline text-on-surface hover:bg-surface-variant transition-all font-body-md">Load More Dishes</button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
