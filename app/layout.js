import "./globals.css";

export const metadata = {
  title: "泡泡爪宠物洗护",
  description: "温和洗护、皮毛护理与预约制宠物护理服务",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
