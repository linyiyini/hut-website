"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

export default function CTABanner() {
  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            欢迎报考湖南工业大学
          </h2>
          <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            加入我们，在中国包装人才的摇篮开启你的精彩大学生活
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
            <Phone className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">招生热线</h3>
            <p className="text-white/70 text-sm">0731-22183936</p>
            <p className="text-white/70 text-sm">0731-22183937</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
            <MapPin className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">学校地址</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              湖南省株洲市天元区
              <br />
              泰山西路 88 号
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
            <ExternalLink className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">官方网站</h3>
            <p className="text-white/70 text-sm">www.hut.edu.cn</p>
            <p className="text-white/50 text-xs mt-1">招生网: zsb.hut.edu.cn</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
