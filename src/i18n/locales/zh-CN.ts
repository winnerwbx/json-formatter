export default {
  // 标题和描述
  title: 'JSON 格式化工具',
  description: '强大的 JSON 处理工具，支持格式化、压缩、转义、Python 互转等功能',
  
  // 历史记录
  history: '历史记录',
  historyRecords: '条记录',
  noHistory: '暂无历史记录',
  clearHistory: '清空历史',
  loadHistory: '从历史记录加载',
  justNow: '刚刚',
  minutesAgo: '分钟前',
  hoursAgo: '小时前',
  daysAgo: '天前',
  
  // 输入输出
  input: '输入',
  output: '输出',
  clear: '清空',
  copy: '复制',
  copied: '已复制',
  
  // 功能标签
  format: '格式化',
  escape: '转义',
  python: 'Python',
  quote: '引号',
  findReplace: '查找替换',
  
  // 格式化
  formatJson: '格式化 JSON',
  minifyJson: '压缩 JSON',
  
  // 转义
  selectiveEscape: '定向转义（选中文本）',
  addEscape: '添加转义',
  removeEscape: '去除转义',
  selectiveEscapeHint: '先在输入区域选中要处理的文本，然后点击按钮',
  fullEscape: '全部转义',
  addEscapeFull: '全部添加转义',
  removeEscapeFull: '全部去除转义',
  escapeHint: '添加或去除 JSON 字符串中的反斜杠转义字符',
  
  // Python 转换
  pythonToJson: 'Python Dict → JSON',
  jsonToPython: 'JSON → Python Dict',
  pythonHint: '在 Python 字典格式和 JSON 格式之间互相转换',
  
  // 引号
  singleToDouble: '单引号 → 双引号',
  quoteHint: '将字符串中的单引号替换为双引号',
  
  // 查找替换
  find: '查找：',
  replaceWith: '替换为：',
  findReplaceBtn: '查找并替换',
  findReplaceHint: '在输入区域中查找并替换文本内容（支持全局替换）',
  enterSearchText: '请输入要查找的内容',
  
  // 错误
  error: '错误：',
  selectTextFirst: '请先选中要处理的文本',
  
  // 预览
  preview: '预览',
} as const;
