import { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'logo', name: 'Logo Design' },
    { id: 'package', name: 'Package Design' },
    { id: 'social', name: 'Social Media' },
    { id: 'thumbnail', name: 'Thumbnails' },
  ];

  const portfolioItems = [
    { category: 'logo', image: 'https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Tech Startup Logo', client: 'InnovateTech' },
    { category: 'logo', image: 'https://images.pexels.com/photos/326576/pexels-photo-326576.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Restaurant Brand', client: 'Flavor House' },
    { category: 'logo', image: 'https://images.pexels.com/photos/1667088/pexels-photo-1667088.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Fitness Brand Logo', client: 'PowerFit' },
    { category: 'logo', image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Fashion Label', client: 'Elite Fashion' },
    { category: 'logo', image: 'https://images.pexels.com/photos/1181346/pexels-photo-1181346.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Coffee Shop Brand', client: 'Bean & Brew' },
    { category: 'logo', image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Digital Agency', client: 'CreativeHub' },
    { category: 'logo', image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Real Estate Logo', client: 'Prime Properties' },
    { category: 'logo', image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Music Label', client: 'Rhythm Records' },
    { category: 'logo', image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Pet Care Brand', client: 'Pawsome Care' },
    { category: 'logo', image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Education Platform', client: 'LearnPro' },

    { category: 'package', image: 'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Organic Cosmetics', client: 'Pure Beauty' },
    { category: 'package', image: 'https://images.pexels.com/photos/3944454/pexels-photo-3944454.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Gourmet Food', client: 'Tasty Treats' },
    { category: 'package', image: 'https://images.pexels.com/photos/4226795/pexels-photo-4226795.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Tea Collection', client: 'Zen Tea' },
    { category: 'package', image: 'https://images.pexels.com/photos/3735769/pexels-photo-3735769.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Chocolate Box', client: 'Cocoa Delights' },
    { category: 'package', image: 'https://images.pexels.com/photos/4226924/pexels-photo-4226924.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Wine Labels', client: 'Vintage Wines' },
    { category: 'package', image: 'https://images.pexels.com/photos/4226881/pexels-photo-4226881.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Supplement Bottles', client: 'VitaHealth' },
    { category: 'package', image: 'https://images.pexels.com/photos/3944405/pexels-photo-3944405.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Perfume Box', client: 'Essence Luxury' },
    { category: 'package', image: 'https://images.pexels.com/photos/4226854/pexels-photo-4226854.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Snack Packaging', client: 'Crunch Bites' },
    { category: 'package', image: 'https://images.pexels.com/photos/3944454/pexels-photo-3944454.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Juice Bottles', client: 'Fresh Squeeze' },
    { category: 'package', image: 'https://images.pexels.com/photos/4226860/pexels-photo-4226860.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Gift Box Design', client: 'Gift Gallery' },

    { category: 'social', image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Instagram Campaign', client: 'Fashion Brand' },
    { category: 'social', image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Facebook Ads', client: 'E-commerce Store' },
    { category: 'social', image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'LinkedIn Posts', client: 'B2B Company' },
    { category: 'social', image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Twitter Graphics', client: 'Tech Startup' },
    { category: 'social', image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Instagram Stories', client: 'Travel Agency' },
    { category: 'social', image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Pinterest Pins', client: 'Home Decor' },
    { category: 'social', image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'TikTok Content', client: 'Entertainment' },
    { category: 'social', image: 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Social Media Kit', client: 'Restaurant Chain' },
    { category: 'social', image: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Event Promotion', client: 'Conference Org' },
    { category: 'social', image: 'https://images.pexels.com/photos/3183172/pexels-photo-3183172.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Brand Campaign', client: 'Sports Brand' },

    { category: 'thumbnail', image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'YouTube Gaming', client: 'Gaming Channel' },
    { category: 'thumbnail', image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Tech Review', client: 'Tech Reviewer' },
    { category: 'thumbnail', image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Vlog Thumbnail', client: 'Travel Vlogger' },
    { category: 'thumbnail', image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Cooking Show', client: 'Food Channel' },
    { category: 'thumbnail', image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Tutorial Series', client: 'Education Channel' },
    { category: 'thumbnail', image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Podcast Cover', client: 'Business Podcast' },
    { category: 'thumbnail', image: 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Music Video', client: 'Music Artist' },
    { category: 'thumbnail', image: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Fitness Videos', client: 'Fitness Coach' },
    { category: 'thumbnail', image: 'https://images.pexels.com/photos/3183172/pexels-photo-3183172.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'News Channel', client: 'News Platform' },
    { category: 'thumbnail', image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Product Launch', client: 'Brand Launch' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-[#DC143C]">Portfolio</span>
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore a showcase of creative excellence across diverse design disciplines
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-[#DC143C] text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer fade-in-up"
              style={{ animationDelay: `${(index % 12) * 0.05}s` }}
              onClick={() => setLightboxImage(item.image)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#DC143C] via-[#DC143C]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-xl mb-1">{item.title}</h3>
                <p className="text-gray-200 text-sm mb-3">{item.client}</p>
                <ExternalLink className="text-[#FFD700] w-6 h-6" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-[#FFD700] transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X size={40} />
          </button>
          <img
            src={lightboxImage}
            alt="Portfolio item"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </section>
  );
};

export default Portfolio;
