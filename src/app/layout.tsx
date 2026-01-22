import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'JSON 格式化工具 ｜ JSON Formatter',
    template: '%s ｜ JSON Formatter',
  },
  description:
    '强大的 JSON 处理工具，支持格式化、压缩、转义、Python 互转、查找替换等功能',
  keywords: [
    'JSON',
    '格式化',
    '压缩',
    '转义',
    'Python',
    '查找替换',
    'JSON工具',
  ],
  authors: [{ name: 'Coze Code Team', url: 'https://code.coze.cn' }],
  generator: 'Coze Code',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <html lang="en">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
