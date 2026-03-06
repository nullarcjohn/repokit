# RepoKit — Repository Setup Toolkit

## What It Does
CLI tool that instantly generates professional repository files tailored to your actual codebase.

One command: `npx repokit init` → scans your project, generates everything.

## Core Features (v1.0)

### `repokit init`
Scans the current directory and generates:
- **README.md** — project name, description, install instructions, usage, license badge (detects package.json, Cargo.toml, go.mod, pyproject.toml, etc.)
- **.gitignore** — language-appropriate (detects from files present)
- **LICENSE** — prompts for license type (MIT default), fills in author/year
- **CONTRIBUTING.md** — standard contributing guidelines
- **CODE_OF_CONDUCT.md** — Contributor Covenant
- **.editorconfig** — sensible defaults for detected language

### Flags
- `--force` — overwrite existing files
- `--dry-run` — preview what would be generated
- `--skip <file>` — skip specific files
- `--license <type>` — set license (mit, apache2, gpl3, bsd2, bsd3, unlicense, isc)
- `--author <name>` — set author name
- `--no-interactive` — skip all prompts, use defaults

### Detection Logic
Scan the directory for:
- `package.json` → Node.js project
- `Cargo.toml` → Rust
- `go.mod` → Go
- `pyproject.toml` / `setup.py` / `requirements.txt` → Python
- `Gemfile` → Ruby
- `pom.xml` / `build.gradle` → Java
- `*.sln` / `*.csproj` → .NET
- Mixed → detect primary language

Each detection maps to appropriate .gitignore patterns, README install commands, etc.

## Architecture
- Pure Node.js, zero heavy dependencies
- Use `commander` for CLI
- Use `inquirer` for interactive prompts
- Templates stored as JS template literals (no template engine dependency)
- ESM modules (`"type": "module"` in package.json)

## Package Details
- Name: `repokit`
- Bin: `repokit` → `bin/repokit.mjs`
- License: MIT
- Node: >=18

## Directory Structure
```
repokit/
├── package.json
├── README.md
├── LICENSE
├── bin/
│   └── repokit.mjs          # CLI entry point  
├── src/
│   ├── index.mjs             # Main orchestrator
│   ├── detect.mjs            # Language/framework detection
│   ├── generators/
│   │   ├── readme.mjs
│   │   ├── gitignore.mjs
│   │   ├── license.mjs
│   │   ├── contributing.mjs
│   │   ├── codeOfConduct.mjs
│   │   └── editorconfig.mjs
│   └── templates/
│       ├── gitignore/        # .gitignore templates per language  
│       └── licenses/         # License text templates
└── test/
    └── detect.test.mjs
```

## Build Instructions
1. Set up package.json with type: module, bin field, dependencies (commander, inquirer)
2. Build all source files per the directory structure
3. Make sure `node bin/repokit.mjs init --help` works
4. Make sure `node bin/repokit.mjs init --no-interactive` works in a test directory
5. Write a good README.md for the package itself
6. Include comprehensive .gitignore templates for all listed languages
7. Include full license texts for: MIT, Apache-2.0, GPL-3.0, BSD-2-Clause, BSD-3-Clause, ISC, Unlicense
