const INSTALL_COMMANDS = {
  node: '```bash\nnpm install\n```',
  rust: '```bash\ncargo build\n```',
  go: '```bash\ngo build ./...\n```',
  python: '```bash\npip install -r requirements.txt\n```',
  ruby: '```bash\nbundle install\n```',
  java: '```bash\nmvn install\n```',
  dotnet: '```bash\ndotnet restore\n```',
  unknown: '```bash\n# Add install instructions here\n```',
};

const LICENSE_BADGES = {
  mit: '[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)',
  apache2: '[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)',
  gpl3: '[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)',
  bsd2: '[![License](https://img.shields.io/badge/License-BSD_2--Clause-orange.svg)](https://opensource.org/licenses/BSD-2-Clause)',
  bsd3: '[![License](https://img.shields.io/badge/License-BSD_3--Clause-blue.svg)](https://opensource.org/licenses/BSD-3-Clause)',
  isc: '[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)',
  unlicense: '[![License: Unlicense](https://img.shields.io/badge/license-Unlicense-blue.svg)](http://unlicense.org/)',
};

export function generateReadme({ name, description, language, license }) {
  const badge = LICENSE_BADGES[license] || '';
  const install = INSTALL_COMMANDS[language] || INSTALL_COMMANDS.unknown;

  return `# ${name}

${badge}

${description || 'A new project.'}

## Installation

${install}

## Usage

\`\`\`bash
# Add usage instructions here
\`\`\`

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

This project is licensed under the terms specified in the [LICENSE](LICENSE) file.
`;
}
