import React from 'react';
import { Calendar, MapPin, Building } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      year: '2010 - Present',
      title: 'WordPress Developer',
      company: 'VIRCROSOFT',
      location: 'Remote',
      description: 'Leading WordPress development projects, creating custom themes and plugins, and managing client websites with focus on performance and user experience.',
      skills: ['WordPress', 'PHP', 'MySQL', 'JavaScript', 'CSS3']
    },
    {
      year: '2010 - Present',
      title: 'Full-Stack Web Developer',
      company: 'VIRCROSOFT',
      location: 'Remote',
      description: 'Developing complete web applications using modern technologies, implementing e-commerce solutions, and maintaining large-scale systems.',
      skills: ['PHP', 'JavaScript', 'MySQL', 'Laravel', 'Vue.js']
    },
    {
      year: '2020 - Present',
      title: 'Blockchain Engineer',
      company: 'Various Projects',
      location: 'Remote',
      description: 'Specializing in Web3 technologies, developing decentralized applications using React, Next.js, and blockchain integration.',
      skills: ['React', 'Next.js', 'Web3', 'Blockchain', 'Smart Contracts']
    },
    {
      year: '2019 - Present',
      title: 'UI/UX Designer',
      company: 'Freelance',
      location: 'Remote',
      description: 'Creating intuitive user interfaces and experiences for web applications, focusing on user-centered design principles.',
      skills: ['UI/UX Design', 'Figma', 'Adobe Creative Suite', 'Prototyping']
    },
    {
      year: '2018 - 2022',
      title: 'IT Teacher',
      company: 'Educational Institution',
      location: 'Latvia',
      description: 'Teaching programming concepts, web development, and computer science fundamentals to students of various levels.',
      skills: ['Education', 'Programming', 'Web Development', 'Mentoring']
    },
    {
      year: '2016 - 2017',
      title: 'C++ Programmer',
      company: 'SLIME TECH',
      location: 'Latvia',
      description: 'Developing desktop applications and system software using C++, focusing on performance optimization and system integration.',
      skills: ['C++', 'System Programming', 'Performance Optimization']
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Professional Experience</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A timeline of my professional journey, showcasing growth and expertise 
              across multiple domains of technology.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-blue-200"></div>

            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-center gap-2 text-blue-600 text-sm font-semibold mb-2">
                      <Calendar size={16} />
                      {exp.year}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{exp.title}</h3>
                    
                    <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
                      <div className="flex items-center gap-1">
                        <Building size={14} />
                        {exp.company}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        {exp.location}
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4">{exp.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;