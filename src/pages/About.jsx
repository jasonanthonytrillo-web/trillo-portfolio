import { motion } from 'framer-motion'

export default function About() {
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
      transition: { duration: 0.8 },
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
            About Me
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            className="relative"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-full aspect-square bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg overflow-hidden border border-purple-500/30">
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=600&fit=crop"
                alt="About"
                className="w-full h-full object-cover"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div
            variants={containerVariants}
            className="space-y-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-gray-300 text-lg leading-relaxed"
            >
              I'm a passionate full-stack developer with a love for creating beautiful and functional web experiences. With expertise in modern JavaScript frameworks and a keen eye for design, I bring ideas to life with clean, efficient code.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-300 text-lg leading-relaxed"
            >
              My journey in tech started with a curiosity about how things work on the web. Over the years, I've developed a strong foundation in both frontend and backend development, with a particular passion for creating engaging user experiences through animations and interactive design.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-300 text-lg leading-relaxed"
            >
              When I'm not coding, you can find me exploring new design trends, contributing to open-source projects, or sharing knowledge with the developer community.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <div className="px-4 py-2 bg-purple-500/20 rounded-lg border border-purple-500/30">
                <p className="text-purple-300 text-sm font-semibold">5+ Years Experience</p>
              </div>
              <div className="px-4 py-2 bg-purple-500/20 rounded-lg border border-purple-500/30">
                <p className="text-purple-300 text-sm font-semibold">20+ Projects</p>
              </div>
              <div className="px-4 py-2 bg-purple-500/20 rounded-lg border border-purple-500/30">
                <p className="text-purple-300 text-sm font-semibold">100% Dedicated</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
