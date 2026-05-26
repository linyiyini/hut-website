import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "湖南工业大学 - 中国包装人才的摇篮",
  description:
    "湖南工业大学是国家市场监督管理总局与湖南省人民政府共建高校，湖南省双一流建设高校。以包装教育为特色，工、理、管、文、经、法、艺多学科协调发展。欢迎报考湖南工业大学！",
  keywords: [
    "湖南工业大学",
    "HUT",
    "包装工程",
    "双一流",
    "招生",
    "株洲",
    "湖南高校",
  ],
  openGraph: {
    title: "湖南工业大学 - 中国包装人才的摇篮",
    description:
      "国家市场监督管理总局与湖南省人民政府共建高校，湖南省双一流建设高校",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full scroll-smooth">
      <body className="min-h-full antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
