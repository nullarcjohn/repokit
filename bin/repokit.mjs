#!/usr/bin/env node

import { Command } from 'commander';
import { init } from '../src/index.mjs';

const program = new Command();

program
  .name('repokit')
  .description('CLI tool that instantly generates professional repository files tailored to your codebase')
  .version('1.0.0');

program
  .command('init')
  .description('Generate repository files for the current directory')
  .option('--force', 'Overwrite existing files', false)
  .option('--dry-run', 'Preview what would be generated', false)
  .option('--skip <files...>', 'Skip specific files')
  .option('--license <type>', 'License type (mit, apache2, gpl3, bsd2, bsd3, isc, unlicense)', 'mit')
  .option('--author <name>', 'Author name')
  .option('--no-interactive', 'Skip all prompts, use defaults')
  .action((options) => {
    const dir = process.cwd();
    const { results, language } = init(dir, {
      force: options.force,
      dryRun: options.dryRun,
      skip: options.skip || [],
      license: options.license,
      author: options.author || '',
      noInteractive: !options.interactive,
    });

    console.log(`\n🏗️  repokit — detected: ${language}\n`);

    for (const { file, status } of results) {
      const icon = status === 'created' ? '✅' :
                   status === 'would-create' ? '📋' :
                   status === 'exists' ? '⏭️ ' :
                   status === 'skipped' ? '🚫' : '❓';
      console.log(`  ${icon}  ${file} — ${status}`);
    }

    console.log();
  });

program.parse();
