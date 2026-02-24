import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#0F766E] to-[#042F2E] text-white py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">

        {/* Left Content */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            Empowering Telangana with <br />
            <span className="text-[#00D4AA]">Secure Digital Payments</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-6 text-lg text-gray-200"
          >
            Add money, transfer instantly, pay bills, and access government services —
            all in one powerful wallet.
          </motion.p>

          <div className="mt-8 flex gap-4">
            <button className="bg-[#00D4AA] text-black px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#00D4AA]/40 transition">
              Create Wallet
            </button>

            <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition">
              Login
            </button>
          </div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          <div className="absolute w-72 h-72 bg-[#00D4AA] blur-3xl opacity-30 rounded-full"></div>

          <Image
            src="/mobile-mockup.png"
            alt="T Wallet App"
            width={300}
            height={600}
            className="relative z-10"
          />
        </motion.div>
      </div>
    </section>
  );
}
