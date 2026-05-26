"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          title="数说工大"
          subtitle="用数据见证办学实力与辉煌成就"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-white shadow-md border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                <AnimatedCounter
                  to={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  duration={stat.value > 1000 ? 2.5 : 2}
                />
              </div>
              <div className="mt-3 text-sm md:text-base text-gray-500 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
