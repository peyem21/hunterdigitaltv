import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

const GlowCard = ({ icon, title, description, href = "#" }) => {
  // mouse-based tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rX = useTransform(y, [-60, 60], [10, -10]);
  const rY = useTransform(x, [-60, 60], [-10, 10]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left - rect.width / 2;
    const py = e.clientY - rect.top - rect.height / 2;
    x.set(px);
    y.set(py);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      className="group relative block rounded-2xl transition-transform will-change-transform"
      style={{ rotateX: rX, rotateY: rY }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* outer glow */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/30 via-primary/60 to-primary/30 opacity-0 blur transition-opacity duration-300 group-hover:opacity-100" />

      {/* card body */}
      <div className="relative rounded-2xl bg-black/70 ring-1 ring-white/5 p-6 md:p-7">
        {/* shine sweep */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute -inset-y-12 -left-24 w-2/3 rotate-12 bg-gradient-to-r from-white/10 via-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        <motion.div
          className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 ring-1 ring-primary/40"
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {icon}
        </motion.div>

        <h3 className="text-xl font-bold tracking-tight">{title}</h3>
        <p className="mt-2 text-sm text-gray-300 leading-relaxed">{description}</p>

        <motion.span
          className="mt-5 inline-flex items-center text-sm font-semibold text-primary"
          whileHover={{ x: 3 }}
        >
          Learn more →
        </motion.span>
      </div>
    </motion.a>
  );
};

export default GlowCard;
