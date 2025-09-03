import React from "react"
import { motion } from "framer-motion"; 


export default function MusicBars() {
  const bars = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    height: Math.random() * 40 + 10,
    duration: Math.random() * 1 + 0.5,
    delay: Math.random() * 0.5,
  }))

  return (
    <div className="flex justify-center items-end space-x-1 opacity-70 mt-8">
      {bars.map((bar) => (
        <motion.div
          key={bar.id}
          className="bg-gradient-to-t from-red to-red-light rounded-t"
          style={{
            width: '4px',
            height: `${bar.height}px`,
          }}
          animate={{
            scaleY: [0.3, 1, 0.3],
          }}
          transition={{
            duration: bar.duration,
            delay: bar.delay,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  )
}