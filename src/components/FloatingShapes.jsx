import { motion } from 'framer-motion'

export default function FloatingShapes() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute w-80 h-80 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full filter blur-3xl"
        style={{ top: '10%', left: '10%' }}
        animate={{
          y: [0, 30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        opacity={0.15}
      />
      <motion.div
        className="absolute w-60 h-60 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full filter blur-3xl"
        style={{ bottom: '20%', right: '10%' }}
        animate={{
          y: [0, -30, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        opacity={0.15}
      />
      <motion.div
        className="absolute w-72 h-72 bg-gradient-to-r from-orange-600 to-red-600 rounded-full filter blur-3xl"
        style={{ top: '50%', right: '5%' }}
        animate={{
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        opacity={0.1}
      />
    </div>
  )
}
