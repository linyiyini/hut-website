"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { motion } from "framer-motion";
import {
  Briefcase,
  Globe2,
  Users2,
  Building2,
  ArrowRight,
} from "lucide-react";

const highlights = [
  {
    icon: Briefcase,
    title: "全国就业 50 强",
    description:
      "教育部评选的全国毕业生就业典型经验高校 50 强，毕业生就业率长期保持在 95% 以上，深受用人单位好评。",
  },
  {
    icon: Globe2,
    title: "国际合作交流",
    description:
      "与美国亚利桑那大学、纽约州立大学，英国德比大学、林肯大学，澳大利亚麦考瑞大学等全球知名高校建立深度合作。",
  },
  {
    icon: Users2,
    title: "杰出校友网络",
    description:
      "建校 60 余年来培养了大批包装行业领军人才、企业家和技术骨干，校友遍布全国各地及海外。",
  },
  {
    icon: Building2,
    title: "产学研一体化",
    description:
      "与中国包装联合会、中车集团、株洲硬质合金集团等龙头企业建立深度产学研合作关系。",
  },
];

export default function Careers() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          title="就业与发展"
          subtitle="立足湖南，面向全国，培养高素质应用型人才"
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="p-6 flex gap-5 h-full">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-extrabold">95%+</div>
              <div className="text-sm text-white/70 mt-1">毕业生就业率</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold">1000+</div>
              <div className="text-sm text-white/70 mt-1">校企合作单位</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold">20+</div>
              <div className="text-sm text-white/70 mt-1">国际合作高校</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold">60+</div>
              <div className="text-sm text-white/70 mt-1">年办学历史</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
