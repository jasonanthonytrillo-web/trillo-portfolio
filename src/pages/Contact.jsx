import { motion } from 'framer-motion'
import ContactForm from '../components/ContactForm'

export default function Contact() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const contactMethods = [
    {
      icon: '✉️',
      title: 'Email',
      value: 'jasonanthonytrillo@example.com',
      link: 'mailto:jasonanthonytrillo@example.com',
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/jasonanthonytrillo',
      link: 'https://linkedin.com/in/jasonanthonytrillo',
    },
    {
      icon: '💻',
      title: 'GitHub',
      value: 'github.com/jasonanthonytrillo-web',
      link: 'https://github.com/jasonanthonytrillo-web',
    },
  ]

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
          className="text-4xl sm:text-5xl font-bold mb-4 text-center"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Get In Touch
          </span>
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto"
        >
          Have a question or want to collaborate? I'd love to hear from you. Feel free to reach out!
        </motion.p>

        {/* Contact Methods */}
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              href={method.link}
              variants={itemVariants}
              className="p-6 rounded-lg bg-slate-800/50 border border-purple-500/30 hover:border-purple-500/60 transition-colors text-center group cursor-pointer"
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">{method.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{method.title}</h3>
              <p className="text-purple-400 group-hover:text-purple-300 transition-colors text-sm">
                {method.value}
              </p>
            </motion.a>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div variants={itemVariants} className="p-8 rounded-lg bg-slate-800/30 border border-purple-500/20">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Send me a message</h3>
          <ContactForm />
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-6 mt-12"
        >
          {[
            { icon: '𝕏', link: 'https://twitter.com' },
            { icon: 'in', link: 'https://linkedin.com' },
            { icon: '⭐', link: 'https://github.com' },
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 flex items-center justify-center text-xl hover:from-purple-600/40 hover:to-pink-600/40 transition-colors"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
