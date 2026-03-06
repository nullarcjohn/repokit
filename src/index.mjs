import { writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { detect, getProjectInfo } from './detect.mjs';
import { generateReadme } from './generators/readme.mjs';
import { generateGitignore } from './generators/gitignore.mjs';
import { generateLicense } from './generators/license.mjs';
import { generateContributing } from './generators/contributing.mjs';
import { generateCodeOfConduct } from './generators/codeOfConduct.mjs';
import { generateEditorconfig } from './generators/editorconfig.mjs';

const GENERATORS = [
  { file: 'README.md', generate: generateReadme },
  { file: '.gitignore', generate: generateGitignore },
  { file: 'LICENSE', generate: generateLicense },
  { file: 'CONTRIBUTING.md', generate: generateContributing },
  { file: 'CODE_OF_CONDUCT.md', generate: generateCodeOfConduct },
  { file: '.editorconfig', generate: generateEditorconfig },
];

export function init(dir, options = {}) {
  const { force = false, dryRun = false, skip = [], license = 'mit', author = '', noInteractive = true } = options;
  const { language, name: langName } = detect(dir);
  const projectInfo = getProjectInfo(dir);
  const year = new Date().getFullYear();

  const context = {
    name: projectInfo.name,
    description: projectInfo.description,
    language,
    langName,
    license,
    author: author || projectInfo.author || '',
    year,
  };

  const results = [];

  for (const { file, generate } of GENERATORS) {
    if (skip.includes(file)) {
      results.push({ file, status: 'skipped' });
      continue;
    }

    const filePath = join(dir, file);
    if (existsSync(filePath) && !force) {
      results.push({ file, status: 'exists' });
      continue;
    }

    const content = generate(context);

    if (dryRun) {
      results.push({ file, status: 'would-create' });
    } else {
      writeFileSync(filePath, content, 'utf8');
      results.push({ file, status: 'created' });
    }
  }

  return { language: langName, results };
}
