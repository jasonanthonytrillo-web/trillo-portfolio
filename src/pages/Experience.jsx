import { motion } from 'framer-motion'

export default function Experience() {
  const experiences = [
    {
      year: '2021 - Present',
      title: 'Senior Frontend Developer',
      company: 'Tech Innovations Inc.',
      description:
        'Leading frontend development initiatives, mentoring junior developers, and architecting scalable UI solutions using React and modern web technologies.',
    },
    {
      year: '2019 - 2021',
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      description:
        'Developed and maintained full-stack web applications, implemented RESTful APIs, and optimized database queries for performance.',
    },
    {
      year: '2018 - 2019',
      title: 'Junior Developer',
      company: 'StartUp Hub',
      description:
        'Built responsive websites and web applications, collaborated with design teams, and contributed to open-source projects.',
    },
  ]

  const education = [
    {
      year: '2017',
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      details: 'Specialized in Web Development and Software Engineering',
    },
    {
      year: '2020',
      degree: 'Advanced React Certification',
      school: 'Online Learning Platform',
      details: 'Comprehensive training in React, Redux, and modern JavaScript',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.section
      className="relative w-full min-h-screen flex items-center pt-32 px-4 sm:px-6 lg:px-8 pb-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
    >
      <div className="max-w-4xl mx-auto w-full">
        <motion.h2
          variants={itemVariants}
          className="text-4xl sm:text-5xl font-bold mb-12 text-center"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Experience & Education
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          <motion.div variants={containerVariants} className="space-y-8">
            <h3 className="text-2xl font-bold text-white">Experience</h3>
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative pl-8 pb-8 border-l-2 border-purple-500/30 last:pb-0"
              >
                <motion.div
                  className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full -translate-x-[9px]"
                  whileHover={{ scale: 1.5 }}
                />
                <p className="text-sm text-purple-400 font-semibold">{exp.year}</p>
                <h4 className="text-xl font-bold text-white mt-2">{exp.title}</h4>
                <p className="text-gray-400 text-sm mb-2">{exp.company}</p>
                <p className="text-gray-400">{exp.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Education */}
          <motion.div variants={containerVariants} className="space-y-8">
            <h3 className="text-2xl font-bold text-white">Education</h3>
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative pl-8 pb-8 border-l-2 border-purple-500/30 last:pb-0"
              >
                <motion.div
                  className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full -translate-x-[9px]"
                  whileHover={{ scale: 1.5 }}
                />
                <p className="text-sm text-purple-400 font-semibold">{edu.year}</p>
                <h4 className="text-xl font-bold text-white mt-2">{edu.degree}</h4>
                <p className="text-gray-400 text-sm mb-2">{edu.school}</p>
                <p className="text-gray-400">{edu.details}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
