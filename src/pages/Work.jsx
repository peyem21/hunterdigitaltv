// // src/pages/Work.jsx
// import { motion } from "framer-motion"
// import { Music, Megaphone, User, FileMusic, PenTool, DollarSign, BarChart, Film } from "lucide-react"
// import { Card, CardContent } from "@/components/ui/card";


// const services = [
//   {
//     id: 1,
//     title: "Music Distribution",
//     description: "Distribute your songs to Spotify, Apple Music, Boomplay, Audiomack, and 150+ platforms.",
//     icon: <Music className="w-10 h-10 text-red-600" />,
//   },
//   {
//     id: 2,
//     title: "Digital Marketing & Promotion",
//     description: "Targeted campaigns on YouTube, TikTok, Instagram, and playlist pitching.",
//     icon: <Megaphone className="w-10 h-10 text-red-600" />,
//   },
//   {
//     id: 3,
//     title: "Artist Development",
//     description: "Career coaching, branding, and long-term growth strategies.",
//     icon: <User className="w-10 h-10 text-red-600" />,
//   },
//   {
//     id: 4,
//     title: "Label Services",
//     description: "Full-service support for labels – distribution, accounting, and royalty collection.",
//     icon: <FileMusic className="w-10 h-10 text-red-600" />,
//   },
//   {
//     id: 5,
//     title: "Publishing Administration",
//     description: "Manage your copyrights, licensing, sync placements, and publishing royalties.",
//     icon: <PenTool className="w-10 h-10 text-red-600" />,
//   },
//   {
//     id: 6,
//     title: "Content Creation",
//     description: "Creative designs, music videos, cover arts, and digital content production.",
//     icon: <Film className="w-10 h-10 text-red-600" />,
//   },
//   {
//     id: 7,
//     title: "Monetization",
//     description: "Maximize revenue through YouTube Content ID, TikTok, and social monetization.",
//     icon: <DollarSign className="w-10 h-10 text-red-600" />,
//   },
//   {
//     id: 8,
//     title: "Analytics & Insights",
//     description: "Track your performance with transparent, real-time reports and growth analytics.",
//     icon: <BarChart className="w-10 h-10 text-red-600" />,
//   },
// ]

// export default function Work() {
//   return (
//     <section className="bg-black text-white py-20 px-6 relative overflow-hidden">
//       {/* Animated Background */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 0.2 }}
//         transition={{ duration: 2 }}
//         className="absolute inset-0 bg-[url('/images/music-bg.jpg')] bg-cover bg-center"
//       />

//       {/* Content */}
//       <div className="relative z-10 max-w-7xl mx-auto text-center">
//         <h2 className="text-4xl font-bold mb-6">Our Services</h2>
//         <p className="text-gray-300 mb-12">
//           HunterDigital offers end-to-end music and artist services, helping you grow your career with professional support.
//         </p>

//         {/* Services Grid */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {services.map((service, index) => (
//             <motion.div
//               key={service.id}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.15 }}
//               whileHover={{ scale: 1.05 }}
//             >
//               <Card className="bg-red-600 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all h-full">
//                 <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
//                   {service.icon}
//                   <h3 className="text-xl font-semibold">{service.title}</h3>
//                   <p className="text-gray-100 text-sm">{service.description}</p>
//                   <button className="mt-4 px-4 py-2 bg-black rounded-lg hover:bg-gray-800 transition text-sm">
//                     Learn More
//                   </button>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
