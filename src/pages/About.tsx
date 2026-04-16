import PageHero from '../components/PageHero';

export default function About() {
  const values = [
    {
      title: 'Quality',
      description: 'We source only the highest quality beans from certified organic, sustainable farms.',
    },
    {
      title: 'Transparency',
      description: 'Complete traceability from farm to cup. Know exactly where your coffee comes from.',
    },
    {
      title: 'Sustainability',
      description: 'Supporting farming practices that protect the environment for future generations.',
    },
    {
      title: 'Community',
      description: 'Building relationships with farmers and customers who share our values.',
    },
    {
      title: 'Innovation',
      description: 'Continuously exploring new roasting techniques while respecting tradition.',
    },
    {
      title: 'Integrity',
      description: 'Operating with honesty and ethical practices in every aspect of our business.',
    },
  ];

  return (
    <div className="pt-16">
      <PageHero
        imageSrc="https://www.royalcupcoffee.com/sites/default/files/images/blog/AdobeStock_159183621update.jpg"
        title="Our Story"
        subtitle="Born from a passion for exceptional coffee and sustainable practices"
      />

      <section className="section">
        <div className="container-custom section-padding">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-4xl font-bold text-espresso-900 mb-6">
              A Journey to Pure Coffee
            </h2>
            <p className="text-lg text-espresso-700 leading-loose mb-6">
              Coffee Shop was founded with a simple mission: to bring the world's finest organic, non-GMO coffee to your cup while supporting farmers who practice sustainable agriculture.
            </p>
            <p className="text-lg text-espresso-700 leading-loose mb-6">
              We believe that great coffee starts with great farming. That's why we've built direct relationships with small-scale farmers across Africa, Central America, and South America who share our commitment to organic practices and environmental stewardship.
            </p>
            <p className="text-lg text-espresso-700 leading-loose">
              Every bean tells a story—of the soil it grew in, the hands that nurtured it, and the tradition of sustainable farming. We're honored to share that story with every cup.
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-8 my-16 py-8 border-y border-sage-200">
            <div className="text-center">
              <div className="text-4xl font-bold text-sage-700 mb-2">500+</div>
              <div className="text-espresso-700">Partner Farmers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-sage-700 mb-2">45+</div>
              <div className="text-espresso-700">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-sage-700 mb-2">15+</div>
              <div className="text-espresso-700">Years Operating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-sage-700 mb-2">100%</div>
              <div className="text-espresso-700">Certified Organic</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="section bg-cream-50">
        <div className="container-custom section-padding">
          <h2 className="text-center font-display text-4xl font-bold text-espresso-900 mb-16">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card p-8 hover:shadow-lg transition-shadow">
                <h3 className="font-display text-2xl font-semibold text-espresso-900 mb-3 flex items-center">
                  <span className="inline-block w-2 h-2 bg-sage-700 rounded-full mr-3"></span>
                  {value.title}
                </h3>
                <p className="text-espresso-700 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="section">
        <div className="container-custom section-padding">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-4xl font-bold text-espresso-900 mb-8">
              Our Vision
            </h2>
            <p className="text-lg text-espresso-700 leading-loose mb-8">
              We envision a world where every cup of coffee represents a positive impact on people and planet. A world where farmers are fairly compensated, ecosystems are protected, and coffee lovers worldwide can taste the authentic flavors of origin with complete peace of mind.
            </p>
            <p className="text-lg text-espresso-700 leading-loose">
              Together with our customers and farming partners, we're building that world, one cup at a time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
