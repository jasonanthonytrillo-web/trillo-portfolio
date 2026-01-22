import { motion } from 'framer-motion'
import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce application with user authentication, product catalog, shopping cart, and secure payment processing using Stripe.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '🛍️',
    },
    {
      id: 2,
      title: 'Real-Time Chat Application',
      description: 'Full-stack messaging platform featuring real-time communication using WebSocket, user authentication, and message persistence.',
      tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      image: '💬',
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive data visualization platform with interactive charts, real-time analytics, and custom report generation capabilities.',
      tags: ['React', 'Chart.js', 'PostgreSQL', 'Express'],
      image: '📊',
    },
    {
      id: 4,
      title: 'Project Management System',
      description: 'Full-featured project management tool with task tracking, team collaboration, deadline management, and progress monitoring.',
      tags: ['React', 'Node.js', 'PostgreSQL', 'JWT Auth'],
      image: '📋',
    },
    {
      id: 5,
      title: 'Content Management System',
      description: 'Robust CMS platform with user roles, content scheduling, SEO optimization, and media management for digital content creation.',
      tags: ['React', 'Express', 'MongoDB', 'Multer'],
      image: '📝',
    },
    {
      id: 6,
      title: 'API Development & Integration',
      description: 'RESTful API design with comprehensive documentation, authentication, rate limiting, and integration with third-party services.',
      tags: ['Node.js', 'Express', 'REST API', 'PostgreSQL'],
      image: '🔌',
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
