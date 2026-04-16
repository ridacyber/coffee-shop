import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import PageHero from '../components/PageHero';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real application, this would send to a backend service
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="pt-16">
      <PageHero
        imageSrc="https://allisonbishop.com/wp-content/uploads/2018/08/kaboompics_Cup-of-coffee-MacBook-laptop-glasses-on-table-in-cafe.jpg"
        title="Get in Touch"
        subtitle="We'd love to hear from you"
      />

      <section className="section">
        <div className="container-custom section-padding">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Contact Information Sidebar */}
            <div className="md:col-span-1">
              <h2 className="font-display text-2xl font-bold text-espresso-900 mb-8">
                Contact Information
              </h2>

              {/* Address */}
              <div className="mb-8">
                <div className="flex gap-4 mb-2">
                  <MapPin className="w-6 h-6 text-sage-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-espresso-900 mb-2">Address</h3>
                    <p className="text-espresso-700">
                      123 Coffee Lane<br />
                      Brew City, BC 12345<br />
                      Canada
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="mb-8">
                <div className="flex gap-4 mb-2">
                  <Phone className="w-6 h-6 text-sage-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-espresso-900 mb-2">Phone</h3>
                    <p className="text-espresso-700">
                      <a href="tel:+15551234567" className="hover:text-sage-700 no-underline">
                        (555) 123-4567
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="mb-8">
                <div className="flex gap-4 mb-2">
                  <Mail className="w-6 h-6 text-sage-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-espresso-900 mb-2">Email</h3>
                    <p className="text-espresso-700">
                      <a href="mailto:hello@coffeeshop.local" className="hover:text-sage-700 no-underline">
                        hello@coffeeshop.local
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="mb-8">
                <div className="flex gap-4 mb-2">
                  <Clock className="w-6 h-6 text-sage-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-espresso-900 mb-2">Hours</h3>
                    <p className="text-espresso-700">
                      Mon - Fri: 6am - 6pm<br />
                      Sat - Sun: 7am - 5pm
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="card p-6 bg-cream-50 border-sage-200">
                <h3 className="font-semibold text-espresso-900 mb-4">Departments</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="mailto:orders@coffeeshop.local" className="text-sage-700 hover:text-sage-900 no-underline">
                      Orders & Shipping
                    </a>
                  </li>
                  <li>
                    <a href="mailto:wholesale@coffeeshop.local" className="text-sage-700 hover:text-sage-900 no-underline">
                      Wholesale & Partnerships
                    </a>
                  </li>
                  <li>
                    <a href="mailto:sourcing@coffeeshop.local" className="text-sage-700 hover:text-sage-900 no-underline">
                      Sourcing Questions
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <h2 className="font-display text-2xl font-bold text-espresso-900 mb-8">
                Send us a Message
              </h2>

              {submitted && (
                <div className="mb-8 p-6 bg-sage-100 border border-sage-300 rounded-sm">
                  <p className="text-sage-800 font-semibold">
                    Thank you for your message! We'll get back to you as soon as possible.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-espresso-900 font-semibold mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-sage-200 rounded-sm focus:outline-none focus:border-sage-700 focus:ring-1 focus:ring-sage-700 bg-white"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-espresso-900 font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-sage-200 rounded-sm focus:outline-none focus:border-sage-700 focus:ring-1 focus:ring-sage-700 bg-white"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-espresso-900 font-semibold mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-sage-200 rounded-sm focus:outline-none focus:border-sage-700 focus:ring-1 focus:ring-sage-700 bg-white"
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Question</option>
                    <option value="wholesale">Wholesale Inquiry</option>
                    <option value="sourcing">Sourcing Question</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-espresso-900 font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-sage-200 rounded-sm focus:outline-none focus:border-sage-700 focus:ring-1 focus:ring-sage-700 bg-white resize-none"
                    placeholder="Tell us what's on your mind..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn-primary w-full text-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section bg-cream-50">
        <div className="container-custom section-padding">
          <h2 className="text-center font-display text-4xl font-bold text-espresso-900 mb-12">
            Visit Our Location
          </h2>
          <div className="w-full h-96 bg-sage-200 rounded-sm flex items-center justify-center text-espresso-700">
            <div className="text-center">
              <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">Visit us at 123 Coffee Lane, Brew City</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
