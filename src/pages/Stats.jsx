import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion'

export default function StatsSection(){
  const statsRef = useRef(null)
  const isInView = useInView(statsRef, { once: true })
  const [counters, setCounters] = useState({
    artists: 0,
    streams: 0,
    countries: 0,
    years: 0
  })

  const stats = [
    { key: 'artists', target: 1000, suffix: '', label: 'Artists Served' },
    { key: 'streams', target: 100, suffix: 'M', label: 'Million Streams' },
    { key: 'countries', target: 50, suffix: '+', label: 'Countries Reached' },
    { key: 'years', target: 5, suffix: '+', label: 'Years Experience' }
  ]

  useEffect(() => {
    if (isInView) {
      stats.forEach(({ key, target }) => {
        let current = 0
        const increment = target / 50
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            current = target
            clearInterval(timer)
          }
          setCounters(prev => ({ ...prev, [key]: Math.floor(current) }))
        }, 50)
      })
    }
  }, [isInView])

  return (
    <section className="py-16 glass-red" ref={statsRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(({ key, suffix, label }, index) => (
            <motion.div
              key={key}
              className="stats-item"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-red mb-2">
                {counters[key]}{suffix}
              </div>
              <div className="text-gray-300 text-sm md:text-base">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
