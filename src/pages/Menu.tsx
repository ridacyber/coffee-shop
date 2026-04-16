import { useState } from 'react';
import { Leaf, Flower2 } from 'lucide-react';
import PageHero from '../components/PageHero';

interface MenuItem {
  id: string;
  name: string;
  category: 'coffee' | 'food';
  description: string;
  price: string;
  isOrganic: boolean;
  isNonGMO: boolean;
  image: string;
}

const menu: MenuItem[] = [
  {
    id: '1',
    name: 'Organic Espresso',
    category: 'coffee',
    description: 'Rich and bold single-origin espresso from our Ethiopian farms',
    price: '$3.50',
    isOrganic: true,
    isNonGMO: true,
    image: 'https://www.gaggia.com/app/uploads/2021/10/780x520-2.jpg',
  },
    {
      id: '2',
      name: 'Sustainable Americano',
      category: 'coffee',
      description: 'Crisp and smooth, made with organic beans and filtered water',
      price: '$4.00',
      isOrganic: true,
      isNonGMO: true,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: '3',
      name: 'Fair Trade Latte',
      category: 'coffee',
      description: 'Creamy oat milk latte with fairtrade certified arabica',
      price: '$5.50',
      isOrganic: true,
      isNonGMO: true,
      image: 'https://chelseapeachtree.com/wp-content/uploads/2021/06/iced-oat-latte-1-of-1-8.jpg',
    },
    {
      id: '4',
      name: 'Organic Cappuccino',
      category: 'coffee',
      description: 'Perfect balance of espresso and steamed milk',
      price: '$5.00',
      isOrganic: true,
      isNonGMO: false,
      image: 'https://guentercoffee.com/cdn/shop/articles/anleitung-cappuccino-blogheader.jpg?v=1758119315&width=1400',
    },
    {
      id: '5',
      name: 'Avocado Toast',
      category: 'food',
      description: 'Fresh organic avocado on whole grain sourdough with heirloom tomatoes',
      price: '$8.50',
      isOrganic: true,
      isNonGMO: true,
      image: 'https://alegumeaday.com/wp-content/uploads/2024/03/Bean-avocado-toast-1.jpg',
    },
    {
      id: '6',
      name: 'Organic Granola Bowl',
      category: 'food',
      description: 'House-made granola with organic greek yogurt and fresh berries',
      price: '$7.50',
      isOrganic: true,
      isNonGMO: true,
      image: 'https://m.media-amazon.com/images/I/81-QALOiX7L._SX679_.jpg',
    },
  ];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'coffee' | 'food'>('all');

  const filteredMenu = selectedCategory === 'all' 
    ? menu 
    : menu.filter(item => item.category === selectedCategory);

  return (
    <div className="pt-16">
      <PageHero
        imageSrc="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&q=80"
        title="Our Menu"
        subtitle="Carefully curated organic and non-GMO selections"
      />

      <section className="section">
        <div className="container-custom section-padding">
          {/* Filter Buttons */}
          <div className="flex gap-4 mb-12 justify-center flex-wrap">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-sage-700 text-white'
                  : 'bg-sage-100 text-sage-700 hover:bg-sage-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedCategory('coffee')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'coffee'
                  ? 'bg-sage-700 text-white'
                  : 'bg-sage-100 text-sage-700 hover:bg-sage-200'
              }`}
            >
              Coffee
            </button>
            <button
              onClick={() => setSelectedCategory('food')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'food'
                  ? 'bg-sage-700 text-white'
                  : 'bg-sage-100 text-sage-700 hover:bg-sage-200'
              }`}
            >
              Food
            </button>
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMenu.map((item) => (
              <div key={item.id} className="card overflow-hidden hover:shadow-lg transition-shadow">
                {/* Item Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                    {item.isOrganic && (
                      <div className="flex items-center gap-1 bg-sage-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        <Leaf className="w-4 h-4" />
                        Organic
                      </div>
                    )}
                    {item.isNonGMO && (
                      <div className="flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        <Flower2 className="w-4 h-4" />
                        Non-GMO
                      </div>
                    )}
                  </div>
                </div>

                {/* Item Details */}
                <div className="p-6 bg-white">
                  <h3 className="font-display text-xl font-semibold text-espresso-900 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-espresso-700 text-sm mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-sage-700">
                      {item.price}
                    </span>
                    <button className="btn-primary text-sm">
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
