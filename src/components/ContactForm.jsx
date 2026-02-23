import { motion } from 'framer-motion'
import { useState } from 'react'
import emailjs from 'emailjs-com'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // Initialize EmailJS (use public key only on client)
      emailjs.init('pFBNTQNHPL3UCY71V')

      // Send email
      const result = await emailjs.send(
        'service_1zu5zwb',
        'template_n1j9mjm',
        {
          to_email: 'jason.trillo@urios.edu.ph',
          name: formData.name,
          from_name: formData.name,
          message: formData.message,
          time: new Date().toLocaleString(),
        }
      )

      if (result.status === 200) {
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
        setFormData({ name: '', email: '', message: '' })
      }
    } catch (err) {
      const errorMessage = err.text || err.message || 'Unknown error'
      setError(`Failed to send message: ${errorMessage}`)
      console.error('Email error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const inputVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.1, duration: 0.5 },
    }),
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto space-y-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <motion.div custom={0} variants={inputVariants}>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Name
        </label>
        <motion.input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
          placeholder="Your name"
          whileFocus={{ scale: 1.02 }}
        />
      </motion.div>

      <motion.div custom={1} variants={inputVariants}>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Email
        </label>
        <motion.input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
          placeholder="your@email.com"
          whileFocus={{ scale: 1.02 }}
        />
      </motion.div>

      <motion.div custom={2} variants={inputVariants}>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Message
        </label>
        <motion.textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows="5"
          className="w-full px-4 py-3 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors resize-none"
          placeholder="Your message..."
          whileFocus={{ scale: 1.02 }}
        />
      </motion.div>

      <motion.button
        type="submit"
        custom={3}
        variants={inputVariants}
        disabled={isLoading}
        className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-shadow relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
        whileHover={{ scale: isLoading ? 1 : 1.02 }}
        whileTap={{ scale: isLoading ? 1 : 0.98 }}
      >
        <span className="relative z-10">
          {isLoading ? 'Sending...' : submitted ? 'Message Sent! ✓' : 'Send Message'}
        </span>
      </motion.button>

      {error && (
        <motion.div
          className="text-center text-red-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {error}
        </motion.div>
      )}

      {submitted && (
        <motion.div
          className="text-center text-green-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          Thank you! I'll get back to you soon.
        </motion.div>
      )}
    </motion.form>
  )
}
