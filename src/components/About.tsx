import { Palette, Award, Users, TrendingUp } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Palette, value: '500+', label: 'Projects Completed' },
    { icon: Award, value: '6+', label: 'Years Experience' },
    { icon: Users, value: '200+', label: 'Happy Clients' },
    { icon: TrendingUp, value: '95%', label: 'Client Satisfaction' },
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#DC143C] to-[#FFD700]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-[#DC143C]">Me</span>
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="fade-in-left">
            <div className="relative">
              <div className="absolute inset-0 bg-[#DC143C] rounded-lg transform rotate-3 opacity-20"></div>
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Designer at work"
                className="relative rounded-lg shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 fade-in-right">
            <h3 className="text-3xl font-bold text-gray-900">
              Crafting Visual Excellence Since 2017
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm Muhammad Yasir, a passionate graphic designer with over 6 years of experience transforming ideas into stunning visual realities. My journey in design began with a simple love for art and has evolved into a professional career serving clients worldwide.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              My design philosophy centers on understanding each client's unique story and translating it into compelling visual narratives. I believe that great design isn't just about aesthetics—it's about creating meaningful connections between brands and their audiences.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Specializing in brand identity, web design, and visual storytelling, I combine creativity with strategic thinking to deliver designs that not only look beautiful but also drive results. Every project is an opportunity to push creative boundaries and exceed expectations.
            </p>
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 bg-[#DC143C] text-white font-semibold rounded-lg hover:bg-[#B8112D] hover:scale-105 transition-all duration-300 shadow-lg"
              >
                View My Work
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 bg-[#FFD700] text-[#DC143C] font-semibold rounded-lg hover:bg-[#FFC700] hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Hire Me
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gradient-to-br from-[#DC143C] to-[#8B0000] rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <stat.icon className="w-12 h-12 mx-auto mb-4 text-[#FFD700]" />
              <div className="text-4xl font-bold text-white mb-2 counter" data-target={stat.value}>
                {stat.value}
              </div>
              <div className="text-gray-100 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
