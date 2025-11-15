import { Check, Star } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      name: 'Starter Package',
      price: '$199',
      popular: false,
      description: 'Perfect for startups and individuals looking to establish their brand identity',
      features: [
        'Basic logo design (3 concepts)',
        '2 revision rounds',
        'Vector files (AI, EPS)',
        'PNG & JPG formats',
        'Basic brand guidelines',
        'Social media profile images',
        '5 business days delivery',
        'Email support',
      ],
      gradient: 'from-gray-700 to-gray-900',
    },
    {
      name: 'Professional Package',
      price: '$499',
      popular: true,
      description: 'Comprehensive brand identity solution for growing businesses',
      features: [
        'Premium logo design (5 concepts)',
        '5 revision rounds',
        'Complete brand identity kit',
        'All source files included',
        'Detailed brand guidelines',
        'Business card design',
        'Letterhead & envelope design',
        'Social media kit (10+ templates)',
        '3 business days delivery',
        'Priority support',
      ],
      gradient: 'from-[#DC143C] to-[#8B0000]',
    },
    {
      name: 'Digital Package',
      price: '$799',
      popular: false,
      description: 'Complete digital presence with web and social media design',
      features: [
        'Everything in Professional',
        'Website design (5 pages)',
        'Responsive layouts',
        'Social media banner pack',
        'Email signature design',
        'Instagram story templates',
        'YouTube thumbnail templates',
        'Unlimited revisions',
        '5 business days delivery',
        '24/7 support',
      ],
      gradient: 'from-purple-600 to-purple-900',
    },
    {
      name: 'Premium Package',
      price: '$1,499',
      popular: false,
      description: 'Full brand ecosystem with ongoing support and unlimited creativity',
      features: [
        'Everything in Digital',
        'Complete brand ecosystem',
        'Package design mockups',
        'Marketing collateral design',
        'Presentation templates',
        'Print-ready materials',
        '3 months ongoing support',
        'Unlimited revisions',
        'Rush delivery available',
        'Dedicated account manager',
        'Brand consultation sessions',
      ],
      gradient: 'from-[#FFD700] to-[#FFA500]',
    },
  ];

  return (
    <section id="packages" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-10 w-32 h-32 bg-[#DC143C] rounded-full blur-3xl opacity-10"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-[#FFD700] rounded-full blur-3xl opacity-10"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Design <span className="text-[#DC143C]">Packages</span>
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the perfect package tailored to your business needs and budget
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden fade-in-up ${
                pkg.popular ? 'ring-4 ring-[#FFD700] scale-105' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-[#FFD700] text-[#DC143C] px-4 py-1 text-sm font-bold flex items-center gap-1">
                  <Star size={16} fill="currentColor" />
                  Most Popular
                </div>
              )}

              <div className={`bg-gradient-to-br ${pkg.gradient} p-8 text-white`}>
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold mb-2">
                  {pkg.price}
                  <span className="text-lg font-normal opacity-80">/project</span>
                </div>
              </div>

              <div className="p-8">
                <p className="text-gray-600 mb-6 min-h-[60px]">{pkg.description}</p>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#DC143C] flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-3 rounded-lg font-bold transition-all duration-300 hover:scale-105 ${
                    pkg.popular
                      ? 'bg-[#DC143C] text-white hover:bg-[#B8112D]'
                      : 'bg-gray-100 text-[#DC143C] hover:bg-[#DC143C] hover:text-white'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-gray-700 mb-4">
            Need a custom solution? Let's discuss your unique requirements.
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-[#FFD700] text-[#DC143C] font-bold rounded-lg hover:bg-[#FFC700] hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Request Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default Packages;
