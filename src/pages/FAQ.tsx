import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const faqs: FAQItem[] = [
    {
      id: '1',
      question: 'What does "organic certification" mean for our coffee?',
      answer: 'Our organic certification means our coffee beans are grown without synthetic pesticides, herbicides, or fertilizers. They\'re cultivated using natural soil management techniques and sustainable farming practices. Every crop is tested to ensure it meets strict international organic standards before we source it.',
      category: 'certification',
    },
    {
      id: '2',
      question: 'Are your beans truly non-GMO?',
      answer: 'Yes, absolutely. Coffee is naturally non-GMO because genetic modification isn\'t used in coffee cultivation. However, we go beyond this by partnering with farms that practice heritage seed preservation and sustainable agriculture, ensuring the integrity of the coffee plant\'s natural genetics.',
      category: 'certification',
    },
    {
      id: '3',
      question: 'What\'s the difference between direct trade and fair trade?',
      answer: 'While fair trade provides a minimum price guarantee, our direct trade model goes further. We build personal relationships with farmers, visit farms regularly, and pay premiums that often exceed fair trade prices. This ensures farmers receive sustainable income and can invest in their communities.',
      category: 'sourcing',
    },
    {
      id: '4',
      question: 'How are your coffee beans processed?',
      answer: 'Our beans use traditional wet or dry processing methods that preserve their natural characteristics. The processing method varies by origin and farmer preference, but all methods prioritize preserving the bean\'s unique flavor profile and maintaining sustainability standards.',
      category: 'sourcing',
    },
    {
      id: '5',
      question: 'Do you use any chemicals in the roasting process?',
      answer: 'No. Our roasting process is completely chemical-free. We use traditional drum roasters and monitor temperature precisely to bring out the best in each bean. No coatings, additives, or chemical treatments are used.',
      category: 'process',
    },
    {
      id: '6',
      question: 'How long do your coffee beans stay fresh?',
      answer: 'Our beans are best enjoyed within 4 weeks of roasting. We recommend storing them in an airtight container away from light, heat, and moisture. For whole beans, you\'ll notice peak flavor between days 7-28 after roasting when the beans have fully degassed.',
      category: 'process',
    },
    {
      id: '7',
      question: 'Are your packaging materials sustainable?',
      answer: 'Yes. We use compostable kraft paper bags with a plant-based water barrier. Our labels are printed with soy-based ink on recycled paper. We\'re constantly exploring ways to reduce our environmental footprint, including partnerships with local composting facilities.',
      category: 'sustainability',
    },
    {
      id: '8',
      question: 'How do you support farming communities?',
      answer: 'We invest in farmer education programs, fund clean water infrastructure, and support reforestation projects in our partner communities. We also facilitate knowledge-sharing between farms and provide market intelligence to help farmers make informed decisions.',
      category: 'community',
    },
    {
      id: '9',
      question: 'What if I don\'t like my coffee?',
      answer: 'We stand behind our coffee with a 100% satisfaction guarantee. If you\'re not happy for any reason, we\'ll either replace it or refund your money. We want you to experience what we believe is truly exceptional coffee.',
      category: 'service',
    },
    {
      id: '10',
      question: 'Do you offer wholesale or bulk orders?',
      answer: 'Absolutely! We work with cafes, restaurants, and businesses interested in featuring our organic, sustainable coffee. Contact our wholesale team at wholesale@coffeeshop.local for custom quotes and partnerships.',
      category: 'service',
    },
  ];

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="pt-16">
      <PageHero
        imageSrc="https://www.allrecipes.com/thmb/BmpkR1pEH4WBzHgoH-oMQloHZi8=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/8624835-how-to-make-a-cappuccino-beauty-4x3-0301-13d55eaad60b42058f24369c292d4ccb.jpg"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our organic, sustainable coffee"
      />

      <section className="section">
        <div className="container-custom section-padding">
          <div className="max-w-3xl mx-auto">
            {/* FAQ Content */}
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="border border-sage-200 rounded-sm overflow-hidden"
                >
                  {/* Question Button */}
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between bg-white hover:bg-cream-50 transition-colors text-left"
                  >
                    <h3 className="font-display text-lg font-semibold text-espresso-900 flex-1">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-sage-700 flex-shrink-0 ml-4 transition-transform duration-300 ${
                        openId === faq.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Answer */}
                  {openId === faq.id && (
                    <div className="px-6 py-5 bg-cream-50 border-t border-sage-200">
                      <p className="text-espresso-700 leading-relaxed">
                        {faq.answer}
                      </p>
                      <span className="inline-block mt-4 text-sm font-medium text-sage-600 capitalize bg-sage-100 px-3 py-1 rounded-full">
                        {faq.category}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Still Have Questions */}
            <div className="mt-16 p-8 bg-sage-50 border border-sage-200 rounded-sm text-center">
              <h3 className="font-display text-2xl font-bold text-espresso-900 mb-4">
                Didn't find your answer?
              </h3>
              <p className="text-espresso-700 mb-6">
                Our team is always happy to help with any questions about our coffee or sourcing practices.
              </p>
              <a href="/contact" className="btn-primary inline-block">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
