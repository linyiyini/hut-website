import { GraduationCap, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">湖南工业大学</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              国家市场监督管理总局与湖南省人民政府共建高校
              <br />
              湖南省&ldquo;双一流&rdquo;建设高校
              <br />
              中国包装人才的摇篮
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold mb-4 text-white">快速链接</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>学校简介</li>
              <li>院系设置</li>
              <li>招生信息</li>
              <li>科学研究</li>
              <li>校园生活</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-white">联系我们</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-500" />
                <span>湖南省株洲市天元区泰山西路 88 号</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-gray-500" />
                <span>0731-22183936</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} 湖南工业大学. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
