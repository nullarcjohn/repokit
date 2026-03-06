export function generateContributing({ name }) {
  return `# Contributing to ${name}

Thank you for your interest in contributing! Here are some guidelines to help you get started.

## How to Contribute

1. **Fork** the repository
2. **Clone** your fork locally
3. **Create a branch** for your changes (\`git checkout -b feature/my-feature\`)
4. **Make your changes** and commit them with clear messages
5. **Push** your branch and open a **Pull Request**

## Reporting Issues

- Use the issue tracker to report bugs
- Describe the bug clearly and include steps to reproduce
- Include your environment details (OS, language version, etc.)

## Code Style

- Follow the existing code style and conventions
- Write clear commit messages
- Add tests for new functionality

## Pull Request Guidelines

- Keep PRs focused on a single change
- Update documentation if needed
- Ensure all tests pass before submitting
- Reference related issues in your PR description

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).
`;
}
