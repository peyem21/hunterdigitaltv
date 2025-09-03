import React from "react";
import { motion } from "framer-motion";

const plans = [
  { name: "Starter", price: "$9/mo", features: ["Unlimited Uploads", "Basic Marketing", "24/7 Support"] },
  { name: "Pro", price: "$29/mo", features: ["Everything in Starter", "Advanced Marketing", "Revenue Reports"] },
  { name: "Label", price: "$99/mo", features: ["All Pro Features", "Custom Solutions", "Dedicated Manager"] },
];

export default function Pricing() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-red-600 text-center mb-12">Pricing Plans</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.2 }}
            className="bg-gray-900 p-6 rounded-2xl shadow-lg text-center hover:shadow-red-600/50"
          >
            <h2 className="text-2xl font-bold text-white mb-3">{plan.name}</h2>
            <p className="text-red-500 text-3xl font-bold mb-6">{plan.price}</p>
            <ul className="text-gray-300 space-y-2">
              {plan.features.map((f, i) => <li key={i}>✔ {f}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
