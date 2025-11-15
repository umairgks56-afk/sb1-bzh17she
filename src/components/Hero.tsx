import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = 'Creative Graphic Designer';
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(timer);
      clearInterval(cursorTimer);
    };
  }, []);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#DC143C] via-[#B8112D] to-[#8B0000]">
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-white space-y-6 fade-in-up">
            <h2 className="text-xl md:text-2xl font-light tracking-wide">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold">
              Muhammad <span className="text-[#FFD700]">Yasir</span>
            </h1>
            <h3 className="text-3xl md:text-4xl font-semibold min-h-[50px]">
              {text}
              <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>|</span>
            </h3>
            <p className="text-lg md:text-xl text-gray-100 max-w-2xl leading-relaxed">
              Transforming visions into compelling visual stories with over 6 years of expertise in brand identity, web design, and creative excellence. Let's create something extraordinary together.
            </p>
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-[#FFD700] text-[#DC143C] font-bold rounded-lg hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                View Portfolio
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-[#DC143C] hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Get in Touch
              </button>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-[#FFD700] rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-[#FFD700] shadow-2xl floating-image">
                <img
                  src="https://images.pexels.com/photos/5792641/pexels-photo-5792641.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Muhammad Yasir"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce cursor-pointer hover:text-[#FFD700] transition-colors duration-300"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};

export default Hero;
