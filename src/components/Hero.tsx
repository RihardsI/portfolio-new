import React from 'react';
import { ArrowDown, Mail, Phone, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center pt-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-4">
              Rihards <span className="text-blue-600">Ivanovs</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-6">
              Full-Stack Developer & Technology Enthusiast
            </p>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
              7+ years of experience in web development, specializing in PHP, JavaScript, and modern frameworks. 
              Passionate about creating innovative solutions and building exceptional digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-sm">
              <Mail size={18} className="text-blue-600" />
              <span className="text-gray-700">rihards.ivanovs@email.com</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-sm">
              <Phone size={18} className="text-blue-600" />
              <span className="text-gray-700">+371 12345678</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-sm">
              <MapPin size={18} className="text-blue-600" />
              <span className="text-gray-700">Latvia</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/80 p-6 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">7+</div>
              <p className="text-gray-700">Years Working</p>
            </div>
            <div className="bg-white/80 p-6 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">1000+</div>
              <p className="text-gray-700">Projects Completed</p>
            </div>
            <div className="bg-white/80 p-6 rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">200+</div>
              <p className="text-gray-700">Clients Worldwide</p>
            </div>
          </div>

          <button
            onClick={scrollToAbout}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Learn More
            <ArrowDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;