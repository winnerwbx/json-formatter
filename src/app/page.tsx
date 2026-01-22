'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Play,
  Minimize2,
  ShieldCheck,
  Shield,
  FileJson,
  FileCode,
  Quote,
  Copy,
  Trash2,
  Check,
  History,
  X,
  Clock,
  Replace,
  Languages
} from 'lucide-react';
import type { editor } from 'monaco-editor';
import { type Locale, t, getCurrentLocale, saveLocale } from '@/i18n';
import { LanguageSelector } from '@/components/LanguageSelector';

interface HistoryItem {
  id: string;
  content: string;
  timestamp: number;
}

export default function JsonFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [searchText, setSearchText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [locale, setLocale] = useState<Locale>(getCurrentLocale());

  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  // 从 localStorage 加载历史记录
  useEffect(() => {
    const savedHistory = localStorage.getItem('json-formatter-history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to load history:', e);
      }
    }
  }, []);

  // 保存历史记录到 localStorage
  const saveToHistory = useCallback((content: string) => {
    if (!content.trim()) return;

    const newItem: HistoryItem = {
      id: Date.now().toString(),
      content,
      timestamp: Date.now(),
    };

    setHistory(prev => {
      const filtered = prev.filter(item => item.content !== content);
      const updated = [newItem, ...filtered].slice(0, 20);
      localStorage.setItem('json-formatter-history', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // 防抖保存历史记录
  useEffect(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      if (input.trim()) {
        saveToHistory(input);
      }
    }, 1000);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [input, saveToHistory]);

  // 格式化 JSON
  const formatJson = useCallback((jsonString: string, minify = false) => {
    try {
      setError('');
      let parsed = JSON.parse(jsonString);
      if (minify) {
        setOutput(JSON.stringify(parsed));
      } else {
        setOutput(JSON.stringify(parsed, null, 2));
      }
    } catch (e) {
      setError(`${t('error')} ${(e as Error).message}`);
    }
  }, [locale]);

  // 压缩 JSON
  const minifyJson = useCallback(() => {
    formatJson(input, true);
  }, [input, formatJson]);

  // 获取选中的文本
  const getSelectedText = useCallback(() => {
    if (!editorRef.current) return null;
    const selection = editorRef.current.getSelection();
    if (!selection) return null;
    return editorRef.current.getModel()?.getValueInRange(selection) || null;
  }, []);

  // 替换选中的文本
  const replaceSelectedText = useCallback((newText: string) => {
    if (!editorRef.current) return;
    const selection = editorRef.current.getSelection();
    if (!selection) return;
    editorRef.current.executeEdits('', [
      {
        range: selection,
        text: newText,
      },
    ]);
  }, []);

  // 定向添加转义字符（针对选中文本）
  const addEscapeSelected = useCallback(() => {
    try {
      setError('');
      const selectedText = getSelectedText();
      if (!selectedText) {
        setError(t('selectTextFirst'));
        return;
      }
      const escaped = selectedText.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      replaceSelectedText(escaped);
    } catch (e) {
      setError(`${t('error')} ${(e as Error).message}`);
    }
  }, [getSelectedText, replaceSelectedText, locale]);

  // 定向去除转义字符（针对选中文本）
  const removeEscapeSelected = useCallback(() => {
    try {
      setError('');
      const selectedText = getSelectedText();
      if (!selectedText) {
        setError(t('selectTextFirst'));
        return;
      }
      const unescaped = selectedText.replace(/\\"/g, '"').replace(/\\\\/g, '\\');
      replaceSelectedText(unescaped);
    } catch (e) {
      setError(`${t('error')} ${(e as Error).message}`);
    }
  }, [getSelectedText, replaceSelectedText, locale]);

  // 添加转义字符（全部）
  const addEscape = useCallback(() => {
    try {
      setError('');
      const escaped = input.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      setOutput(escaped);
    } catch (e) {
      setError(`${t('error')} ${(e as Error).message}`);
    }
  }, [input, locale]);

  // 去除转义字符（全部）
  const removeEscape = useCallback(() => {
    try {
      setError('');
      const unescaped = input.replace(/\\"/g, '"').replace(/\\\\/g, '\\');
      setOutput(unescaped);
    } catch (e) {
      setError(`${t('error')} ${(e as Error).message}`);
    }
  }, [input, locale]);

  // Python dict 转 JSON
  const pythonToJson = useCallback(() => {
    try {
      setError('');
      let pythonDict = input
        .replace(/'/g, '"')
        .replace(/True/g, 'true')
        .replace(/False/g, 'false')
        .replace(/None/g, 'null');

      pythonDict = pythonDict.replace(/,(\s*[}\]])/g, '$1');

      const parsed = JSON.parse(pythonDict);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch (e) {
      setError(`${t('error')} ${(e as Error).message}`);
    }
  }, [input, locale]);

  // JSON 转 Python dict
  const jsonToPython = useCallback(() => {
    try {
      setError('');
      const parsed = JSON.parse(input);
      let pythonDict = JSON.stringify(parsed, null, 2)
        .replace(/"/g, "'")
        .replace(/true/g, 'True')
        .replace(/false/g, 'False')
        .replace(/null/g, 'None');
      setOutput(pythonDict);
    } catch (e) {
      setError(`${t('error')} ${(e as Error).message}`);
    }
  }, [input, locale]);

  // 单引号转双引号
  const singleToDoubleQuote = useCallback(() => {
    try {
      setError('');
      let result = input;
      result = result.replace(/'/g, '"');
      setOutput(result);
    } catch (e) {
      setError(`${t('error')} ${(e as Error).message}`);
    }
  }, [input, locale]);

  // 查找并替换（在输入区域）
  const findAndReplace = useCallback(() => {
    if (!searchText) {
      setError(t('enterSearchText'));
      return;
    }
    try {
      setError('');
      const result = input.replaceAll(searchText, replaceText);
      setInput(result);
      setSearchText('');
      setReplaceText('');
    } catch (e) {
      setError(`${t('error')} ${(e as Error).message}`);
    }
  }, [input, searchText, replaceText, locale]);

  // 从历史记录加载
  const loadFromHistory = useCallback((item: HistoryItem) => {
    setInput(item.content);
    setShowHistory(false);
  }, []);

  // 清空输入
  const clearInput = useCallback(() => {
    setInput('');
    setOutput('');
    setError('');
    setSearchText('');
    setReplaceText('');
  }, []);

  // 清除历史记录
  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem('json-formatter-history');
  }, []);

  // 复制结果
  const copyOutput = useCallback(() => {
    navigator.clipboard.writeText(output);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  }, [output]);

  // 格式化并验证输入
  useEffect(() => {
    if (input.trim()) {
      formatJson(input);
    }
  }, [input, formatJson]);

  // 格式化时间戳
  const formatTimestamp = useCallback((timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return t('justNow');
    if (minutes < 60) return `${minutes} ${t('minutesAgo')}`;
    if (hours < 24) return `${hours} ${t('hoursAgo')}`;
    if (days < 7) return `${days} ${t('daysAgo')}`;
    return date.toLocaleDateString();
  }, [locale]);

  return (
    <div className="min-h-screen bg-background">
      {/* 历史记录侧边栏 */}
      {showHistory && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <Card className="absolute right-4 top-4 bottom-4 w-96 shadow-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold flex items-center gap-2">
                <History className="w-5 h-5" />
                {t('history')}
              </h3>
              <div className="flex gap-2">
                {history.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearHistory}
                    title={t('clearHistory')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowHistory(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {history.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  {t('noHistory')}
                </div>
              ) : (
                history.map(item => (
                  <div
                    key={item.id}
                    className="p-3 border rounded-md hover:bg-accent/50 cursor-pointer transition-colors"
                    onClick={() => loadFromHistory(item)}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {formatTimestamp(item.timestamp)}
                      </span>
                    </div>
                    <div className="text-xs font-mono line-clamp-2 opacity-70">
                      {item.content.slice(0, 100)}
                      {item.content.length > 100 && '...'}
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      )}

      <div className="container mx-auto p-4">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <FileJson className="w-8 h-8" />
                {t('title')}
              </h1>
              <p className="text-muted-foreground mt-2">
                {t('description')}
              </p>
            </div>
            <div className="flex gap-2">
              <LanguageSelector 
                currentLocale={locale} 
                onLocaleChange={setLocale}
              />
              <Button
                variant="outline"
                onClick={() => setShowHistory(true)}
                className="gap-2"
              >
                <History className="w-4 h-4" />
                {t('history')}
                {history.length > 0 && (
                  <Badge variant="secondary">{history.length}</Badge>
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* 左侧：输入区域 */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Label className="font-semibold">{t('input')}</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearInput}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                {t('clear')}
              </Button>
            </div>
            <div className="h-[500px] border rounded-md">
              <Editor
                height="100%"
                defaultLanguage="json"
                theme="vs-dark"
                value={input}
                onChange={(value) => setInput(value || '')}
                onMount={(editor) => {
                  editorRef.current = editor;
                }}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  selectOnLineNumbers: true,
                  wordWrap: 'on',
                }}
              />
            </div>
          </Card>

          {/* 右侧：输出区域 */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Label className="font-semibold">{t('output')}</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={copyOutput}
              >
                {copySuccess ? (
                  <>
                    <Check className="w-4 h-4 mr-1" />
                    {t('copied')}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" />
                    {t('copy')}
                  </>
                )}
              </Button>
            </div>
            <div className="h-[500px] border rounded-md">
              <Editor
                height="100%"
                defaultLanguage="json"
                theme="vs-dark"
                value={output}
                options={{
                  readOnly: true,
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  wordWrap: 'on',
                }}
              />
            </div>
          </Card>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-md text-destructive">
            {error}
          </div>
        )}

        {/* 工具栏 */}
        <div className="mt-4">
          <Tabs defaultValue="format" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="format">{t('format')}</TabsTrigger>
              <TabsTrigger value="escape">{t('escape')}</TabsTrigger>
              <TabsTrigger value="python">{t('python')}</TabsTrigger>
              <TabsTrigger value="quote">{t('quote')}</TabsTrigger>
              <TabsTrigger value="find">{t('findReplace')}</TabsTrigger>
            </TabsList>

            <TabsContent value="format" className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => formatJson(input)} className="gap-2">
                  <Play className="w-4 h-4" />
                  {t('formatJson')}
                </Button>
                <Button onClick={minifyJson} variant="outline" className="gap-2">
                  <Minimize2 className="w-4 h-4" />
                  {t('minifyJson')}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="escape" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    {t('selectiveEscape')}
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={addEscapeSelected} variant="outline" className="gap-2" size="sm">
                      <ShieldCheck className="w-4 h-4" />
                      {t('addEscape')}
                    </Button>
                    <Button onClick={removeEscapeSelected} variant="outline" className="gap-2" size="sm">
                      <Shield className="w-4 h-4" />
                      {t('removeEscape')}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t('selectiveEscapeHint')}
                  </p>
                </div>
                <div className="pt-4 border-t">
                  <Label className="text-sm font-medium mb-2 block">
                    {t('fullEscape')}
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={addEscape} variant="outline" className="gap-2" size="sm">
                      <ShieldCheck className="w-4 h-4" />
                      {t('addEscapeFull')}
                    </Button>
                    <Button onClick={removeEscape} variant="outline" className="gap-2" size="sm">
                      <Shield className="w-4 h-4" />
                      {t('removeEscapeFull')}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t('escapeHint')}
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="python" className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button onClick={pythonToJson} variant="outline" className="gap-2">
                  <FileJson className="w-4 h-4" />
                  {t('pythonToJson')}
                </Button>
                <Button onClick={jsonToPython} variant="outline" className="gap-2">
                  <FileCode className="w-4 h-4" />
                  {t('jsonToPython')}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                {t('pythonHint')}
              </p>
            </TabsContent>

            <TabsContent value="quote" className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button onClick={singleToDoubleQuote} variant="outline" className="gap-2">
                  <Quote className="w-4 h-4" />
                  {t('singleToDouble')}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                {t('quoteHint')}
              </p>
            </TabsContent>

            <TabsContent value="find" className="space-y-4">
              <Card className="p-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="search" className="w-20">{t('find')}</Label>
                    <Input
                      id="search"
                      placeholder={t('enterSearchText')}
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      className="flex-1"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Label htmlFor="replace" className="w-20">{t('replaceWith')}</Label>
                    <Input
                      id="replace"
                      placeholder={t('replaceWith')}
                      value={replaceText}
                      onChange={(e) => setReplaceText(e.target.value)}
                      className="flex-1"
                    />
                  </div>
                  <Button onClick={findAndReplace} className="w-full gap-2">
                    <Replace className="w-4 h-4" />
                    {t('findReplaceBtn')}
                  </Button>
                </div>
              </Card>
              <p className="text-sm text-muted-foreground">
                {t('findReplaceHint')}
              </p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
