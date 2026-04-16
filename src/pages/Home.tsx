import { Link } from 'react-router-dom';
import { Leaf, Flower2, Sprout } from 'lucide-react';

export default function Home() {
  const valueCards = [
    {
      icon: Leaf,
      title: 'Organic Certified',
      description: 'All beans sourced from certified organic farms free from synthetic pesticides and fertilizers.',
    },
    {
      icon: Flower2,
      title: 'Non-GMO Guaranteed',
      description: 'We ensure every coffee bean is naturally grown without genetic modification.',
    },
    {
      icon: Sprout,
      title: 'Sustainable Sourcing',
      description: 'Direct relationships with farms practicing sustainable agriculture and fair trade principles.',
    },
  ];

  return (
    <div className="pt-16">
      {/* Full-Screen Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <img
          src="https://fruitbasket.limepack.com/blog/wp-content/uploads/2024/03/modern-cafe-house.jpg"
          alt="Coffee hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg text-sage-200" style={{ WebkitTextStroke: '0.5px white' }}>
            Organic Coffee, Sustainably Sourced
          </h1>
          <p className="text-lg md:text-2xl drop-shadow-md text-cream-50 mb-8">
            Farm-to-cup excellence with every sip. Taste the difference of truly sustainable Coffee.
          </p>
          <Link to="/menu" className="btn-primary text-lg">
            Explore Our Menu
          </Link>
        </div>
      </section>

      {/* Value Cards */}
      <section className="section bg-cream-50">
        <div className="container-custom section-padding">
          <h2 className="text-center font-display text-4xl font-bold mb-16 text-espresso-900">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {valueCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div key={index} className="card p-8 text-center hover:shadow-lg transition-shadow">
                  <div className="inline-block p-4 bg-sage-100 rounded-full mb-6">
                    <Icon className="w-8 h-8 text-sage-700" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-espresso-900 mb-4">
                    {card.title}
                  </h3>
                  <p className="text-espresso-700 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section Previews */}
      <section className="section">
        <div className="container-custom section-padding">
          <h2 className="text-center font-display text-4xl font-bold mb-16 text-espresso-900">
            Explore More
          </h2>
          <div className="flex justify-center gap-6 flex-wrap">
            {/* Menu Preview */}
            <Link to="/menu" onClick={() => window.scrollTo(0, 0)} className="group relative h-64 w-64 rounded-sm overflow-hidden">
              <img
                src="https://cdn.shopify.com/s/files/1/0612/9726/2824/files/art-pairing-coffee-food.png?v=1741481153"
                alt="Menu"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-end p-6">
                <h3 className="font-display text-2xl font-bold text-white">Menu</h3>
              </div>
            </Link>

            {/* About Preview */}
            <Link to="/about" onClick={() => window.scrollTo(0, 0)} className="group relative h-64 w-64 rounded-sm overflow-hidden">
              <img
                src="https://www.royalcupcoffee.com/sites/default/files/images/blog/AdobeStock_159183621update.jpg"
                alt="About"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-end p-6">
                <h3 className="font-display text-2xl font-bold text-white">Our Story</h3>
              </div>
            </Link>

            {/* Sourcing Preview */}
            <Link to="/sourcing" onClick={() => window.scrollTo(0, 0)} className="group relative h-64 w-64 rounded-sm overflow-hidden">
              <img
                src="https://www.theopenroadcoffee.com/uploads/1/3/1/0/131004620/la-gabriela-plantation-2_orig.jpg"
                alt="Sourcing"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-end p-6">
                <h3 className="font-display text-2xl font-bold text-white">Sourcing</h3>
              </div>
            </Link>


          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-sage-700 text-white">
        <div className="container-custom section-padding text-center">
          <h2 className="font-display text-4xl font-bold mb-6">Join Our Community</h2>
          <p className="text-lg text-sage-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for updates on new roasts, sustainable sourcing stories, and exclusive coffee tips.
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 rounded-sm bg-white text-espresso-900 placeholder-espresso-400"
              required
            />
            <button type="submit" className="button px-6 py-3 bg-espresso-900 text-white font-medium rounded-sm hover:bg-espresso-700 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
