import nodeTemplate from '../templates/gitignore/node.mjs';
import rustTemplate from '../templates/gitignore/rust.mjs';
import goTemplate from '../templates/gitignore/go.mjs';
import pythonTemplate from '../templates/gitignore/python.mjs';
import rubyTemplate from '../templates/gitignore/ruby.mjs';
import javaTemplate from '../templates/gitignore/java.mjs';
import dotnetTemplate from '../templates/gitignore/dotnet.mjs';

const templates = { node: nodeTemplate, rust: rustTemplate, go: goTemplate, python: pythonTemplate, ruby: rubyTemplate, java: javaTemplate, dotnet: dotnetTemplate };

const fallback = `# IDE
.vscode/
.idea/
*.swp
*~

# OS
.DS_Store
Thumbs.db

# Environment
.env
`;

export function generateGitignore({ language }) {
  return templates[language] || fallback;
}
