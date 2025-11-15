import { Heart, Facebook, Instagram, Linkedin, Twitter, Github } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: 'Logo Design', href: '#portfolio' },
      { name: 'Package Design', href: '#portfolio' },
      { name: 'Social Media', href: '#portfolio' },
      { name: 'Thumbnails', href: '#portfolio' },
    ],
    company: [
      { name: 'About Me', href: '#about' },
      { name: 'My Skills', href: '#skills' },
      { name: 'Experience', href: '#experience' },
      { name: 'Portfolio', href: '#portfolio' },
    ],
    support: [
      { name: 'Contact', href: '#contact' },
      { name: 'Packages', href: '#packages' },
      { name: 'Services', href: '#services' },
      { name: 'Testimonials', href: '#testimonials' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#DC143C] to-[#FFD700]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-[#FFD700]">Muhammad</span> Yasir
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Creative Graphic Designer specializing in brand identity, web design, and visual storytelling with 6+ years of excellence.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-gray-800 p-3 rounded-full hover:bg-[#DC143C] transition-all duration-300 hover:scale-110"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 text-[#FFD700]">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#FFD700] transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 bg-[#DC143C] rounded-full"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 text-[#FFD700]">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#FFD700] transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 bg-[#DC143C] rounded-full"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 text-[#FFD700]">Get In Touch</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#FFD700] transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 bg-[#DC143C] rounded-full"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              &copy; {currentYear} Muhammad Yasir. All rights reserved.
            </p>
            <p className="text-gray-400 flex items-center gap-2">
              Made with <Heart size={16} className="text-[#DC143C] fill-[#DC143C] animate-pulse" /> by Muhammad Yasir
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
