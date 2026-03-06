import { readdirSync, readFileSync } from 'node:fs';
import { join, basename } from 'node:path';

const DETECTORS = [
  { files: ['package.json'], language: 'node', name: 'Node.js' },
  { files: ['Cargo.toml'], language: 'rust', name: 'Rust' },
  { files: ['go.mod'], language: 'go', name: 'Go' },
  { files: ['pyproject.toml', 'setup.py', 'requirements.txt'], language: 'python', name: 'Python' },
  { files: ['Gemfile'], language: 'ruby', name: 'Ruby' },
  { files: ['pom.xml', 'build.gradle'], language: 'java', name: 'Java' },
];

const DOTNET_PATTERNS = ['.sln', '.csproj'];

export function detect(dir) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return { language: 'unknown', name: 'Unknown' };
  }

  for (const detector of DETECTORS) {
    if (detector.files.some(f => entries.includes(f))) {
      return { language: detector.language, name: detector.name };
    }
  }

  if (entries.some(e => DOTNET_PATTERNS.some(p => e.endsWith(p)))) {
    return { language: 'dotnet', name: '.NET' };
  }

  return { language: 'unknown', name: 'Unknown' };
}

export function getProjectInfo(dir) {
  const fallbackName = basename(dir) || 'my-project';
  try {
    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
    return {
      name: pkg.name || fallbackName,
      description: pkg.description || '',
      author: pkg.author || '',
    };
  } catch {
    return { name: fallbackName, description: '', author: '' };
  }
}
