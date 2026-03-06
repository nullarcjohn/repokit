const INDENT_MAP = {
  node: { style: 'space', size: 2 },
  python: { style: 'space', size: 4 },
  go: { style: 'tab', size: 4 },
  rust: { style: 'space', size: 4 },
  java: { style: 'space', size: 4 },
  ruby: { style: 'space', size: 2 },
  dotnet: { style: 'space', size: 4 },
  unknown: { style: 'space', size: 2 },
};

export function generateEditorconfig({ language }) {
  const { style, size } = INDENT_MAP[language] || INDENT_MAP.unknown;
  return `# EditorConfig — https://editorconfig.org

root = true

[*]
indent_style = ${style}
indent_size = ${size}
end_of_line = lf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true

[*.md]
trim_trailing_whitespace = false

[Makefile]
indent_style = tab
`;
}
