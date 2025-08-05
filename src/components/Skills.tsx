import React from 'react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['HTML5', 'CSS3', 'SASS', 'JavaScript ES6', 'React.js', 'Vue.js', 'jQuery', 'Material UI', 'Responsive Design']
    },
    {
      title: 'Backend Development',
      skills: ['PHP', 'Node.js', 'Laravel', 'REST APIs', 'GraphQL', 'MVC Architecture', 'Server Management']
    },
    {
      title: 'Database & Systems',
      skills: ['MySQL', 'SQL', 'PL/SQL', 'Database Design', 'Linux', 'Windows Server', 'Docker', 'GCP']
    },
    {
      title: 'CMS & Frameworks',
      skills: ['WordPress', 'Joomla', 'Redux', 'E-commerce Platforms', 'CRM Systems', 'CMS Development']
    },
    {
      title: 'Modern Technologies',
      skills: ['Blockchain Development', 'Web3 Technologies', 'Next.js', 'CI/CD', 'Git', 'FTP', 'Testing']
    },
    {
      title: 'Design & Security',
      skills: ['UI/UX Design', 'Cybersecurity', 'System Monitoring', 'Software Documentation', 'IT Teaching']
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Technical Skills</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive skill set developed over 7+ years of hands-on experience 
              across multiple technologies and domains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                  {category.title}
                </h3>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="flex items-center justify-between">
                      <span className="text-gray-700">{skill}</span>
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-4 bg-blue-600 text-white px-8 py-4 rounded-lg">
              <span className="text-lg font-semibold">Always Learning</span>
              <span className="text-blue-200">•</span>
              <span className="text-lg">Adapting to New Technologies</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;