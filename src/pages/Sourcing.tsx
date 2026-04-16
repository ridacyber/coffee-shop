import PageHero from '../components/PageHero';

interface Farm {
  id: string;
  name: string;
  location: string;
  altitude: string;
  specialty: string;
  description: string;
  image: string;
}

export default function Sourcing() {
  const journey = [
    {
      step: 1,
      title: 'Cultivation',
      description: 'Beans are grown in certified organic farms at high altitudes ensuring optimal flavor development and natural pest management.',
      icon: '🌱',
    },
    {
      step: 2,
      title: 'Harvesting',
      description: 'Hand-picked at peak ripeness by skilled farmers who understand the nuances of coffee cultivation.',
      icon: '✋',
    },
    {
      step: 3,
      title: 'Processing',
      description: 'Wet or dry processed using traditional methods that preserve the beans\' natural characteristics.',
      icon: '⚙️',
    },
    {
      step: 4,
      title: 'Transport',
      description: 'Carefully transported in climate-controlled conditions to maintain bean quality and freshness.',
      icon: '🚚',
    },
    {
      step: 5,
      title: 'Roasting',
      description: 'Small-batch roasted to perfection by our expert roasters, drawing out unique flavor profiles.',
      icon: '🔥',
    },
    {
      step: 6,
      title: 'Delivery',
      description: 'Packaged fresh and delivered to your door, ready to deliver exceptional coffee moments.',
      icon: '🚪',
    },
  ];

  const farms: Farm[] = [
    {
      id: '1',
      name: 'Harar Heights Farm',
      location: 'Ethiopia',
      altitude: '1,800-2,200m',
      specialty: 'Ethiopian Yirgacheffe - Floral & Berry Notes',
      description: 'Working with three generations of the Bekele family, this 80-hectare farm produces incredibly complex coffees with natural fermentation processes that create vibrant flavor notes.',
      image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '2',
      name: 'Sierra Azul Coffee Estate',
      location: 'Colombia',
      altitude: '1,600-1,900m',
      specialty: 'Colombian Geisha - Honeyed & Fruit Forward',
      description: 'This family-owned estate uses shade-grown methods and celebrates biodiversity. Their commitment to sustainability has transformed the surrounding ecosystem.',
      image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '3',
      name: 'Kintamani Valley Cooperative',
      location: 'Indonesia',
      altitude: '1,000-1,500m',
      specialty: 'Indonesian Sumatra - Earthy & Bold',
      description: 'A cooperative of 200+ small farmers united in organic practices. Their wet-hulled processing creates distinctive low-acid, full-bodied cups.',
      image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <div className="pt-16">
      <PageHero
        imageSrc="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80"
        title="Our Sourcing"
        subtitle="Farm-to-cup transparency and partnerships built on trust"
      />

      {/* Farm-to-Cup Journey */}
      <section className="section">
        <div className="container-custom section-padding">
          <h2 className="text-center font-display text-4xl font-bold text-espresso-900 mb-16">
            The Farm-to-Cup Journey
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {journey.map((item) => (
              <div key={item.step} className="card p-8 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-sage-700 text-white flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-espresso-900">
                    {item.title}
                  </h3>
                </div>
                <p className="text-espresso-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Direct Trade */}
      <section className="section bg-cream-50">
        <div className="container-custom section-padding">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-bold text-espresso-900 mb-8 text-center">
              Our Direct Trade Model
            </h2>
            <p className="text-lg text-espresso-700 leading-loose mb-6">
              We've rejected the traditional commodity coffee supply chain and built direct relationships with our farming partners. This approach ensures:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <div>
                  <strong className="text-espresso-900">Fair Prices:</strong>
                  <p className="text-espresso-700">Farmers receive premiums that reflect the true cost and effort of sustainable cultivation.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <div>
                  <strong className="text-espresso-900">Transparency:</strong>
                  <p className="text-espresso-700">Complete visibility into how your coffee is grown, processed, and roasted.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <div>
                  <strong className="text-espresso-900">Impact:</strong>
                  <p className="text-espresso-700">Direct investment in farming communities through education, infrastructure, and environmental protection.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Partner Farms */}
      <section className="section">
        <div className="container-custom section-padding">
          <h2 className="text-center font-display text-4xl font-bold text-espresso-900 mb-16">
            Meet Our Partner Farms
          </h2>
          <div className="space-y-16">
            {farms.map((farm) => (
              <div key={farm.id} className="grid md:grid-cols-2 gap-8 items-center">
                <div className={`${farm.id === '2' ? 'md:order-2' : ''}`}>
                  <img
                    src={farm.image}
                    alt={farm.name}
                    className="w-full h-96 object-cover rounded-sm"
                  />
                </div>
                <div className={`${farm.id === '2' ? 'md:order-1' : ''}`}>
                  <h3 className="font-display text-3xl font-bold text-espresso-900 mb-2">
                    {farm.name}
                  </h3>
                  <p className="text-sage-700 font-semibold mb-4 text-lg">
                    {farm.location}
                  </p>
                  <div className="mb-4 space-y-2">
                    <p><strong className="text-espresso-900">Altitude:</strong> {farm.altitude}</p>
                    <p><strong className="text-espresso-900">Specialty:</strong> {farm.specialty}</p>
                  </div>
                  <p className="text-espresso-700 leading-relaxed">
                    {farm.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="section bg-sage-700 text-white">
        <div className="container-custom section-padding text-center">
          <h2 className="font-display text-4xl font-bold mb-6">
            Our Commitment to Impact
          </h2>
          <p className="text-lg text-sage-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            For every pound of coffee sold, we invest in farmer education, reforestation projects, and water conservation initiatives in our partner communities. By choosing our coffee, you're directly supporting sustainable agriculture and thriving farming families around the world.
          </p>
        </div>
      </section>
    </div>
  );
}
