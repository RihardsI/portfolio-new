import React from 'react';
import { Code, Database, Globe, Shield, Palette, Users } from 'lucide-react';

const About: React.FC = () => {
  const specialties = [
    {
      icon: <Code size={24} />,
      title: 'Full-Stack Development',
      description: '7+ years of expertise in PHP, JavaScript, and modern frameworks'
    },
    {
      icon: <Database size={24} />,
      title: 'Database Management',
      description: 'Advanced MySQL, SQL, and PL/SQL with large-scale data handling'
    },
    {
      icon: <Globe size={24} />,
      title: 'Web Technologies',
      description: 'HTML5, CSS3, SASS, React, Vue.js, Node.js, and GraphQL'
    },
    {
      icon: <Shield size={24} />,
      title: 'Security & Systems',
      description: '1+ years cybersecurity experience with Linux/Windows expertise'
    },
    {
      icon: <Palette size={24} />,
      title: 'UI/UX Design',
      description: '4+ years in UI/UX design with 2 years focused design experience'
    },
    {
      icon: <Users size={24} />,
      title: 'Education & Leadership',
      description: '4 years as an IT teacher, mentoring and knowledge sharing'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A passionate full-stack developer with comprehensive experience across the entire technology stack, 
              from frontend design to backend architecture, database management, and system administration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialties.map((specialty, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-200">
                <div className="text-blue-600 mb-4">
                  {specialty.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {specialty.title}
                </h3>
                <p className="text-gray-600">
                  {specialty.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">My Approach</h3>
            <p className="text-lg mb-4">
              I believe in creating robust, scalable solutions that not only meet current requirements but also 
              anticipate future needs. My extensive experience spans from traditional web development to modern 
              blockchain technologies, allowing me to adapt to any project's unique challenges.
            </p>
            <p className="text-lg">
              Whether it's building e-commerce platforms, developing CRM systems, or implementing complex 
              database architectures, I bring a comprehensive understanding of both technical excellence 
              and user experience design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;