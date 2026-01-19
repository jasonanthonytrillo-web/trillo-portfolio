import { motion } from 'framer-motion'
import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with real-time inventory management and payment integration.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '🛍️',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team collaboration features.',
      tags: ['React', 'Firebase', 'Tailwind CSS'],
      image: '✓',
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: 'Data visualization platform with interactive charts and real-time analytics.',
      tags: ['React', 'D3.js', 'PostgreSQL', 'Express'],
      image: '📊',
    },
    {
      id: 4,
      title: 'Social Media Clone',
      description: 'Full-featured social platform with messaging, notifications, and user engagement.',
      tags: ['React', 'Node.js', 'WebSocket', 'MongoDB'],
      image: '💬',
    },
    {
      id: 5,
      title: 'Fitness Tracker',
      description: 'Mobile-first fitness tracking application with workout logging and progress analytics.',
      tags: ['React Native', 'Firebase', 'Chart.js'],
      image: '💪',
    },
    {
      id: 6,
      title: 'Music Streaming Service',
      description: 'Spotify-like music streaming platform with playlist management and recommendations.',
      tags: ['React', 'Web Audio API', 'Node.js'],
      image: '🎵',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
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
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          variants={itemVariants}
          className="text-4xl sm:text-5xl font-bold mb-12 text-center"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Featured Projects
          </span>
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6">
            Interested in collaborating on a project?
          </p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start a Project
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  )
}
