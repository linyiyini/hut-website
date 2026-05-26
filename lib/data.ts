import {
  GraduationCap,
  Building2,
  Users,
  Globe,
  Award,
  BookOpen,
  Microscope,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Department {
  name: string;
  category: string;
  description: string;
  majors: string[];
}

export interface GalleryItem {
  title: string;
  description: string;
  image: string;
}

export const stats: Stat[] = [
  { value: 3853, suffix: " 亩", label: "校园占地面积" },
  { value: 83, suffix: " 个", label: "本科专业" },
  { value: 4, suffix: " 个", label: "ESI 全球前 1% 学科" },
  { value: 3, suffix: " 个", label: "一级学科博士点" },
  { value: 2820, suffix: "+", label: "教职员工" },
  { value: 47000, suffix: "+", label: "全日制在校生" },
  { value: 1958, suffix: " 年", label: "建校历史" },
  { value: 21, suffix: " 个", label: "国家级一流专业" },
];

export const features: Feature[] = [
  {
    icon: Award,
    title: "国家级特色专业",
    description:
      "包装设计、印刷工程、自动化、机械设计制造及其自动化、艺术设计等国家级特色专业，在业内享有盛誉。",
  },
  {
    icon: Globe,
    title: "IAPRI 会员单位",
    description:
      "中国第一个被国际包装协会（IAPRI）接纳的会员单位，全国高校中唯一的中国包装联合会副会长单位。",
  },
  {
    icon: Microscope,
    title: "ESI 全球前 1%",
    description:
      "材料科学、工程科学、化学、生物与生物化学 4 个学科跻身 ESI 全球排名前 1%，科研实力位居省属高校前列。",
  },
  {
    icon: BookOpen,
    title: "完整培养体系",
    description:
      "拥有 3 个一级学科博士点、1 个博士后科研流动站、18 个一级学科硕士点，构建了本-硕-博完整人才培养链。",
  },
  {
    icon: Trophy,
    title: "双一流学科建设",
    description:
      "材料科学与工程入选湖南省世界一流培育学科，设计学入选湖南省国内双一流建设学科。",
  },
  {
    icon: Building2,
    title: "国家级科研平台",
    description:
      "拥有先进包装材料研发技术国家地方联合工程研究中心和全国包装广告研究基地等 83 个省部级以上科研平台。",
  },
];

export const departments: Department[] = [
  {
    name: "包装工程学院",
    category: "工科",
    description:
      "中国包装教育的旗舰学院，包装工程、印刷工程等专业国内领先，被誉为'中国包装人才的摇篮'。",
    majors: ["包装工程", "印刷工程", "高分子材料与工程"],
  },
  {
    name: "包装设计艺术学院",
    category: "艺术",
    description:
      "设计学博士点依托学院，视觉传达设计、产品设计等专业在教育部学科评估中名列前茅。",
    majors: ["视觉传达设计", "产品设计", "数字媒体艺术", "环境设计"],
  },
  {
    name: "材料科学与工程学院",
    category: "工科",
    description:
      "拥有材料科学与工程一级学科博士点，ESI 全球前 1% 学科，湖南省世界一流培育学科。",
    majors: ["材料科学与工程", "新能源材料与器件", "智能材料与结构"],
  },
  {
    name: "计算机与人工智能学院",
    category: "工科",
    description:
      "聚焦人工智能、大数据、软件工程等前沿领域，培养新一代信息技术高端人才。",
    majors: ["人工智能", "计算机科学与技术", "软件工程", "物联网工程"],
  },
  {
    name: "空天技术学院",
    category: "工科",
    description:
      "2024 年新成立的前沿学院，聚焦导航工程与通信工程，服务航天航空国家战略需求。",
    majors: ["导航工程", "通信工程"],
  },
  {
    name: "交通与电气工程学院",
    category: "工科",
    description:
      "2025 年新组建的交叉学科强院，涵盖电气工程、自动化、电子信息等优势专业方向。",
    majors: ["电气工程及其自动化", "自动化", "电子信息工程", "智能电网信息工程"],
  },
];

export const gallery: GalleryItem[] = [
  {
    title: "主校区教学楼",
    description: "现代化教学大楼，承载无数学子的求知梦想",
    image: "/images/campus1.jpg",
  },
  {
    title: "图书馆",
    description: "藏书 284 万余册的知识殿堂，冬暖夏凉的学习圣地",
    image: "/images/campus2.jpg",
  },
  {
    title: "校园秋色",
    description: "金秋时节的校园，建筑与诗意撞满怀",
    image: "/images/campus3.jpg",
  },
  {
    title: "体育场馆",
    description: "现代化综合体育设施，助力学子全面发展",
    image: "/images/campus4.jpg",
  },
  {
    title: "科研实验中心",
    description: "83 个省部级以上科研平台，科技创新前沿阵地",
    image: "/images/campus5.jpg",
  },
  {
    title: "醴陵陶瓷学院",
    description: "传承千年陶瓷文化，独具特色的艺术殿堂",
    image: "/images/campus6.jpg",
  },
];

export const categories = ["全部", "工科", "艺术", "管理", "文法"];
