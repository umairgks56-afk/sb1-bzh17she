import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
    sendVia: 'whatsapp',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const projectTypes = [
    'Logo Design',
    'Package Design',
    'Social Media Design',
    'Thumbnail Design',
    'Brand Identity',
    'Web Design',
    'Other',
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.projectType) newErrors.projectType = 'Please select a project type';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const message = `Hello! I'm ${formData.name}.\n\nProject Type: ${formData.projectType}\n\nMessage: ${formData.message}\n\nContact Info:\nEmail: ${formData.email}\nPhone: ${formData.phone}`;

    if (formData.sendVia === 'whatsapp') {
      const whatsappNumber = '1234567890';
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    } else {
      const subject = encodeURIComponent(`Design Inquiry - ${formData.projectType}`);
      const body = encodeURIComponent(message);
      window.location.href = `mailto:muhammad.yasir@example.com?subject=${subject}&body=${body}`;
    }

    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: '',
      message: '',
      sendVia: 'whatsapp',
    });
    setErrors({});
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 to-[#DC143C] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#FFD700] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-[#FFD700]">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-4"></div>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            Ready to bring your vision to life? Let's start a conversation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="fade-in-left">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Send a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-[#DC143C] transition-colors ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Muhammad Yasir"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-[#DC143C] transition-colors ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-[#DC143C] transition-colors ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+1 (234) 567-8900"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Project Type</label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-[#DC143C] transition-colors ${
                      errors.projectType ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select a project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && <p className="text-red-500 text-sm mt-1">{errors.projectType}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-[#DC143C] transition-colors resize-none ${
                      errors.message ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-3">Send Message Via:</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="sendVia"
                        value="whatsapp"
                        checked={formData.sendVia === 'whatsapp'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#DC143C]"
                      />
                      <span className="text-gray-700 font-medium">WhatsApp</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="sendVia"
                        value="email"
                        checked={formData.sendVia === 'email'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#DC143C]"
                      />
                      <span className="text-gray-700 font-medium">Email</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#DC143C] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#B8112D] transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-8 fade-in-right">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#DC143C] p-4 rounded-lg">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600">muhammad.yasir@example.com</p>
                    <p className="text-gray-600">design.yasir@example.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#DC143C] p-4 rounded-lg">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                    <p className="text-gray-600">+1 (234) 567-8900</p>
                    <p className="text-gray-600">Available Mon-Fri, 9AM-6PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#DC143C] p-4 rounded-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Location</h4>
                    <p className="text-gray-600">Remote - Working Globally</p>
                    <p className="text-gray-600">Available for worldwide projects</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-2xl shadow-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-[#DC143C] mb-4">Quick Response Guarantee</h3>
              <p className="text-gray-800 mb-6">
                I typically respond within 2-4 hours during business hours. For urgent projects, please mention it in your message.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="text-3xl font-bold text-[#DC143C]">2-4h</p>
                  <p className="text-gray-700 text-sm">Response Time</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-3xl font-bold text-[#DC143C]">24/7</p>
                  <p className="text-gray-700 text-sm">Support Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
