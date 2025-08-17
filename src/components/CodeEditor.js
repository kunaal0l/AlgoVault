import React from 'react';
import AceEditor from 'react-ace';
import 'ace-builds/src-noconflict/mode-c_cpp';
import 'ace-builds/src-noconflict/theme-monokai';
import 'ace-builds/src-noconflict/theme-github';
import 'ace-builds/src-noconflict/theme-tomorrow';
import 'ace-builds/src-noconflict/theme-kuroir';
import 'ace-builds/src-noconflict/theme-twilight';
import 'ace-builds/src-noconflict/theme-xcode';
import 'ace-builds/src-noconflict/theme-textmate';
import 'ace-builds/src-noconflict/theme-solarized_dark';
import 'ace-builds/src-noconflict/theme-solarized_light';
import 'ace-builds/src-noconflict/theme-terminal';
import 'ace-builds/src-noconflict/ext-language_tools';

const CodeEditor = ({ 
  value, 
  onChange, 
  theme = 'monokai', 
  fontSize = 14, 
  showLineNumbers = true,
  height = '400px',
  width = '100%',
  placeholder = '// Write your C++ solution here...',
  readOnly = false
}) => {
  return (
    <div className="border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
      <AceEditor
        mode="c_cpp"
        theme={theme}
        value={value}
        onChange={onChange}
        name="code-editor"
        readOnly={readOnly}
        editorProps={{ $blockScrolling: true }}
        setOptions={{
          enableBasicAutocompletion: true,
          enableLiveAutocompletion: true,
          enableSnippets: true,
          showLineNumbers: showLineNumbers,
          tabSize: 2,
          fontSize: fontSize,
          placeholder: placeholder
        }}
        width={width}
        height={height}
        className="font-mono"
      />
    </div>
  );
};

export default CodeEditor; 