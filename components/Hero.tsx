"use client"
import { motion } from "framer-motion"
export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-black">

            <motion.h1
                className="text-5x1 md:text-7x1 font-bold text-white mb-4"
                initial={{ opacity: 0, y: -30}}
                animate={{ opacity: 1, y: 0}}
                transition={{ duration: 0.6}}
            >
                SHREYASHI NOOPUR
            </motion.h1>

            <motion.h2
                className="text-x1 md:text-2x1 text-gray-400 mb-4"
                initial={{ opacity: 0, y: -20}}
                animate={{ opacity: 1, y: 0}}
                transition={{ duration: 0.6, delay: 0.2}}
            >
                CSE STUDENT & ASPIRING DEVELOPER
            </motion.h2>

            <motion.p
                className="text-gray-500 max-w-md mb-8 text-lg"
                initial={{ opacity: 0}}
                animate={{ opacity: 1}}
                transition={{ duration: 0.6, delay: 0.4}}
            >
                Still learning. Already building.
            </motion.p>

            <motion.div
                className="flex gap-4"
                initial={{ opacity:0 ,y:20}}
                animate={{ opacity:1, y:0}}
                transition={{ duration: 0.6, delay: 0.6}}
            >

                <a href="#projects" className="border border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-black transition">
                    View Projects
                </a>
                
                <a href="/resume.pdf" className="border border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-black transition">
                    Download Resume
                </a>
            </motion.div>
        </section>
    )
}