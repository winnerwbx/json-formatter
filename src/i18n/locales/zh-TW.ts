export default {
  // 标题和描述
  title: 'JSON 格式化工具',
  description: '強大的 JSON 處理工具，支援格式化、壓縮、轉義、Python 互轉等功能',
  
  // 历史记录
  history: '歷史記錄',
  historyRecords: '條記錄',
  noHistory: '暫無歷史記錄',
  clearHistory: '清空歷史',
  loadHistory: '從歷史記錄加載',
  justNow: '剛剛',
  minutesAgo: '分鐘前',
  hoursAgo: '小時前',
  daysAgo: '天前',
  
  // 输入输出
  input: '輸入',
  output: '輸出',
  clear: '清空',
  copy: '複製',
  copied: '已複製',
  
  // 功能标签
  format: '格式化',
  escape: '轉義',
  python: 'Python',
  quote: '引號',
  findReplace: '查找替換',
  
  // 格式化
  formatJson: '格式化 JSON',
  minifyJson: '壓縮 JSON',
  
  // 转义
  selectiveEscape: '定向轉義（選中文本）',
  addEscape: '添加轉義',
  removeEscape: '去除轉義',
  selectiveEscapeHint: '先在輸入區域選中要處理的文本，然後點擊按鈕',
  fullEscape: '全部轉義',
  addEscapeFull: '全部添加轉義',
  removeEscapeFull: '全部去除轉義',
  escapeHint: '添加或去除 JSON 字符串中的反斜杠轉義字符',
  
  // Python 转换
  pythonToJson: 'Python Dict → JSON',
  jsonToPython: 'JSON → Python Dict',
  pythonHint: '在 Python 字典格式和 JSON 格式之間互相轉換',
  
  // 引号
  singleToDouble: '單引號 → 雙引號',
  quoteHint: '將字符串中的單引號替換為雙引號',
  
  // 查找替换
  find: '查找：',
  replaceWith: '替換為：',
  findReplaceBtn: '查找並替換',
  findReplaceHint: '在輸入區域中查找並替換文本內容（支援全局替換）',
  enterSearchText: '請輸入要查找的內容',
  
  // 错误
  error: '錯誤：',
  selectTextFirst: '請先選中要處理的文本',
  
  // 预览
  preview: '預覽',
} as const;
