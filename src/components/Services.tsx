import { Palette, Package, Share2, Image } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: 'Logo Design',
      description: 'Unique and memorable logo designs that capture your brand essence and leave lasting impressions',
      image: 'https://images.pexels.com/photos/196646/pexels-photo-196646.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Custom concepts', 'Vector files', 'Multiple revisions', 'Brand guidelines'],
    },
    {
      icon: Package,
      title: 'Package Design',
      description: 'Eye-catching packaging solutions that make your products stand out on shelves and online',
      image: 'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['3D mockups', 'Print-ready files', 'Label design', 'Box templates'],
    },
    {
      icon: Share2,
      title: 'Social Media Design',
      description: 'Engaging social media graphics that boost your online presence and drive audience engagement',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Post templates', 'Story designs', 'Cover images', 'Ad creatives'],
    },
    {
      icon: Image,
      title: 'Thumbnail Design',
      description: 'Click-worthy thumbnails for YouTube and digital content that maximize views and engagement',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['YouTube thumbnails', 'Blog featured images', 'Video covers', 'Attention-grabbing'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#DC143C] to-[#FFD700]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-[#DC143C]">Services</span>
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive design solutions tailored to elevate your brand and captivate your audience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#DC143C] to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 bg-[#FFD700] p-3 rounded-lg">
                  <service.icon className="w-8 h-8 text-[#DC143C]" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <div className="w-2 h-2 bg-[#DC143C] rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-3 bg-[#DC143C] text-white font-semibold rounded-lg hover:bg-[#B8112D] transition-all duration-300 hover:scale-105"
                >
                  View Samples
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#DC143C] to-[#8B0000] rounded-2xl p-12 text-white text-center shadow-2xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Elevate Your Brand?
          </h3>
          <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
            Let's collaborate to create stunning designs that resonate with your audience and drive results
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 bg-[#FFD700] text-[#DC143C] font-bold rounded-lg hover:bg-white hover:scale-110 transition-all duration-300 shadow-lg text-lg"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
