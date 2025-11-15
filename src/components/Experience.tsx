import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      year: '2023 - Present',
      title: 'Senior Graphic Designer',
      company: 'Creative Studios International',
      description: 'Leading design projects for Fortune 500 clients, managing a team of junior designers, and developing comprehensive brand identities for global brands.',
      achievements: [
        'Increased client satisfaction by 40%',
        'Led 50+ successful brand campaigns',
        'Mentored 5 junior designers',
      ],
    },
    {
      year: '2021 - 2023',
      title: 'Graphic Designer',
      company: 'Digital Design Agency',
      description: 'Created engaging visual content for digital platforms, collaborated with marketing teams, and delivered high-quality designs for web and print media.',
      achievements: [
        'Completed 200+ design projects',
        'Won 3 design excellence awards',
        'Improved workflow efficiency by 30%',
      ],
    },
    {
      year: '2019 - 2021',
      title: 'Visual Designer',
      company: 'BrandCraft Solutions',
      description: 'Developed brand identities for startups and small businesses, designed marketing collateral, and created compelling social media content.',
      achievements: [
        'Designed 80+ brand identities',
        'Increased social engagement by 60%',
        'Built comprehensive design systems',
      ],
    },
    {
      year: '2017 - 2019',
      title: 'Junior Designer',
      company: 'Pixel Perfect Studios',
      description: 'Assisted senior designers in creating logos, packaging designs, and marketing materials while developing fundamental design skills and industry knowledge.',
      achievements: [
        'Supported 100+ client projects',
        'Mastered Adobe Creative Suite',
        'Developed strong design foundation',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-900 to-[#DC143C] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[#FFD700] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional <span className="text-[#FFD700]">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-4"></div>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            A journey of growth, creativity, and excellence spanning over 6 years
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-[#FFD700]"></div>

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative mb-12 fade-in-up ${
                  index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:text-right'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="md:w-1/2 bg-white rounded-xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-[#DC143C] p-3 rounded-lg">
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-2 text-[#DC143C] font-semibold">
                      <Calendar size={18} />
                      <span>{exp.year}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                  <h4 className="text-lg font-semibold text-[#DC143C] mb-4">{exp.company}</h4>
                  <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>

                  <div className="space-y-2">
                    <p className="font-semibold text-gray-900 mb-2">Key Achievements:</p>
                    {exp.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-[#FFD700] rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-700">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-4 md:translate-y-8 w-6 h-6 bg-[#FFD700] rounded-full border-4 border-white shadow-lg"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 bg-[#FFD700] text-[#DC143C] font-bold rounded-lg hover:bg-white hover:scale-110 transition-all duration-300 shadow-lg text-lg"
          >
            Let's Work Together
          </button>
        </div>
      </div>
    </section>
  );
};

export default Experience;
