import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CEO, TechVision Inc',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Muhammad transformed our brand identity completely. His attention to detail and creative vision exceeded all expectations. The logo he designed has become iconic for our company.',
      company: 'TechVision Inc',
    },
    {
      name: 'Michael Chen',
      position: 'Marketing Director, EcoProducts',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Working with Muhammad was an absolute pleasure. His packaging designs helped us increase sales by 45%. Professional, creative, and always delivers on time.',
      company: 'EcoProducts',
    },
    {
      name: 'Emily Rodriguez',
      position: 'Founder, Fashion Forward',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'The social media designs Muhammad created for our brand campaign went viral! His understanding of our target audience and creative execution was phenomenal.',
      company: 'Fashion Forward',
    },
    {
      name: 'David Thompson',
      position: 'Content Creator, YouTube',
      image: 'https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'The thumbnail designs boosted my video views by 60%! Muhammad understands what captures attention and drives clicks. Highly recommend his services.',
      company: 'Thompson Vlogs',
    },
    {
      name: 'Lisa Anderson',
      position: 'Owner, Organic Bakery',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Muhammad designed our complete brand package and it is absolutely stunning. Our customers constantly compliment our branding. Worth every penny!',
      company: 'Sweet Harmony Bakery',
    },
    {
      name: 'James Wilson',
      position: 'Startup Founder, AppNest',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'From logo to website design, Muhammad delivered excellence at every step. His creative solutions helped us secure our first round of funding.',
      company: 'AppNest',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#DC143C] to-[#FFD700]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Client <span className="text-[#DC143C]">Testimonials</span>
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear what my satisfied clients have to say about their experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-gradient-to-br from-[#DC143C] to-[#8B0000] rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-8 left-8 text-[#FFD700] opacity-30">
              <Quote size={80} />
            </div>

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#FFD700] rounded-full blur-xl opacity-50"></div>
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="relative w-32 h-32 rounded-full object-cover border-4 border-[#FFD700] shadow-lg"
                  />
                </div>

                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {testimonials[currentIndex].name}
                  </h3>
                  <p className="text-[#FFD700] font-semibold mb-2">
                    {testimonials[currentIndex].position}
                  </p>
                  <p className="text-gray-200">{testimonials[currentIndex].company}</p>
                  <div className="flex gap-1 mt-2 justify-center md:justify-start">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-[#FFD700] fill-[#FFD700]" />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-white text-lg md:text-xl leading-relaxed mb-8 italic">
                "{testimonials[currentIndex].text}"
              </p>

              <div className="flex items-center justify-between">
                <button
                  onClick={prevTestimonial}
                  className="bg-white text-[#DC143C] p-3 rounded-full hover:bg-[#FFD700] transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <ChevronLeft size={24} />
                </button>

                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentIndex ? 'bg-[#FFD700] w-8' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextTestimonial}
                  className="bg-white text-[#DC143C] p-3 rounded-full hover:bg-[#FFD700] transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-[#FFD700] fill-[#FFD700]" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
