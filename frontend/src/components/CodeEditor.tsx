import React, { useRef } from 'react';
import Editor from '@monaco-editor/react';
import type { OnMount } from '@monaco-editor/react';
import type { Language } from '../types/analysis';

interface CodeEditorProps {
  code: string;
  language: Language;
  theme: 'dark' | 'light';
  onChange: (value: string) => void;
}

const STARTERS: Record<Language, string> = {
  java: `// Paste your Java code here and click "Analyze Code"
// Example: Two Sum using HashMap

import java.util.HashMap;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        HashMap<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
  cpp: `// Paste your C++ code here and click "Analyze Code"
// Example: Binary Search

#include <vector>
using namespace std;

int binarySearch(vector<int>& nums, int target) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
};

const CodeEditor: React.FC<CodeEditorProps> = ({ code, language, theme, onChange }) => {
  const editorRef = useRef<unknown>(null);

  const handleMount: OnMount = (editor) => {
    editorRef.current = editor;
    if (!code) {
      onChange(STARTERS[language]);
    }
  };

  const monacoTheme = theme === 'dark' ? 'vs-dark' : 'vs';

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Editor tab bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 0 0 0',
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-base)',
        flexShrink: 0,
        height: '36px',
      }}>
        {/* Tab */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '0 18px',
          height: '100%',
          borderRight: '1px solid var(--border-base)',
          borderBottom: '2px solid var(--accent)',
          marginBottom: '-1px',
        }}>
          <FileIcon language={language} />
          <span style={{
            fontSize: '12px',
            fontWeight: '500',
            color: 'var(--text-primary)',
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            {language === 'java' ? 'Solution.java' : 'solution.cpp'}
          </span>
        </div>

        {/* Right meta */}
        <div style={{
          paddingRight: '16px',
          fontSize: '11px',
          color: 'var(--text-tertiary)',
          fontFamily: "'JetBrains Mono', monospace",
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <span style={{
            padding: '2px 8px',
            background: 'var(--bg-overlay)',
            border: '1px solid var(--border-dim)',
            borderRadius: '4px',
          }}>
            {language === 'java' ? 'Java 21' : 'C++17'}
          </span>
        </div>
      </div>

      {/* Monaco */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <Editor
          height="100%"
          language={language === 'java' ? 'java' : 'cpp'}
          value={code || STARTERS[language]}
          theme={monacoTheme}
          onChange={(value) => onChange(value ?? '')}
          onMount={handleMount}
          options={{
            fontSize: 13.5,
            lineHeight: 22,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontLigatures: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            tabSize: 4,
            insertSpaces: true,
            renderLineHighlight: 'gutter',
            cursorBlinking: 'smooth',
            cursorStyle: 'line-thin',
            smoothScrolling: true,
            contextmenu: false,
            padding: { top: 16, bottom: 16 },
            scrollbar: { verticalScrollbarSize: 5, horizontalScrollbarSize: 5 },
            bracketPairColorization: { enabled: true },
            guides: { bracketPairs: 'active' },
            overviewRulerBorder: false,
            hideCursorInOverviewRuler: true,
            glyphMargin: false,
            folding: true,
            lineNumbers: 'on',
            lineDecorationsWidth: 8,
            lineNumbersMinChars: 3,
            renderWhitespace: 'none',
            automaticLayout: true,
            suggestOnTriggerCharacters: true,
            quickSuggestions: { other: true, comments: false, strings: false },
          }}
        />
      </div>
    </div>
  );
};

const FileIcon = ({ language }: { language: Language }) => (
  language === 'java' ? (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="#f59e0b" opacity="0.15"/>
      <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#f59e0b" fontFamily="monospace">J</text>
    </svg>
  ) : (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="#3b82f6" opacity="0.15"/>
      <text x="12" y="16" textAnchor="middle" fontSize="8" fontWeight="700" fill="#3b82f6" fontFamily="monospace">C++</text>
    </svg>
  )
);

export default CodeEditor;
