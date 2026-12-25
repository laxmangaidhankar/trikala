# Contributing to TRIKALA (त्रिकला)

Thank you for your interest in contributing to **TRIKALA**!

TRIKALA is an experimental, software-based road safety initiative focused on improving pedestrian safety, driver awareness, and road hazard communication through technology.

As a solo-developed project, contributions, feedback, bug reports, and ideas are welcome. Every contribution should prioritize human safety, accessibility, privacy, and responsible innovation.

## 1. Prerequisites & Local Environment

Before contributing, make sure you have the following installed:

- Git
- Node.js (LTS version)
- npm
- A code editor such as Visual Studio Code
- Any additional dependencies specified in the project's `package.json`.

### Getting Started

Fork the repository and clone your fork:

```bash
git clone https://github.com/YOUR-USERNAME/TRIKALA.git
cd TRIKALA
```

Install dependencies:

```bash
npm install
```

Configure environment variables if required:

```bash
cp .env.example .env
```

Start the development server:

```bash
npm run dev
```

Refer to the project README for the latest setup instructions.

## 2. Branching & Commit Conventions

Create a separate branch for every contribution.

### Branch Naming

Follow this format:

`<type>/<short-description>`

Examples:

- `feat/pedestrian-alerts`
- `feat/driver-dashboard`
- `fix/location-detection`
- `fix/traffic-alerts`
- `docs/update-readme`
- `refactor/dashboard-ui`

### Commit Messages

Use Conventional Commits wherever possible.

Examples:

```text
feat(pedestrian): add road crossing assistance interface
feat(driver): introduce hazard notification dashboard
fix(location): handle inaccurate GPS coordinates
fix(alerts): prevent duplicate traffic notifications
docs(readme): update project setup instructions
refactor(ui): improve responsive dashboard layout
```

Keep commits focused on one logical change and write clear descriptions.

## 3. Code Quality & Verification

Before submitting a contribution, verify the following:

| Area | Expected Checks |
|---|---|
| Functionality | New features work as expected |
| UI/UX | Responsive across supported screen sizes |
| Accessibility | Clear labels, readable text, accessible controls |
| Performance | Avoid unnecessary API calls and rendering |
| Error Handling | Handle unavailable services and network failures |
| Security | Never expose credentials or sensitive user information |
| Testing | Test affected functionality before submission |
| Documentation | Update documentation when functionality changes |

Run the available project checks:

```bash
npm run lint
npm run build
```

Only run commands that are defined in the project's `package.json`.

## 4. Non-Negotiable Engineering Principles

TRIKALA is a road-safety project. The following principles must be respected:

### Human Safety First
- Never introduce functionality that knowingly increases risks for pedestrians or drivers.
- Do not encourage application interaction while driving or crossing roads.
- Clearly distinguish experimental alerts from verified safety information.

### Reliable Alerts
- Account for GPS inaccuracies, network interruptions, delayed notifications, and false alerts.
- Never present an unverified hazard detection as a confirmed emergency.
- Provide sensible fallback behavior when live services are unavailable.

### Privacy & Data Protection
- Collect only the information necessary for the feature.
- Never commit API keys, passwords, tokens, or private credentials.
- Avoid unnecessary storage of location histories, vehicle information, and identifiable images.
- Handle user data responsibly.

### Accessibility & Inclusion
- Consider pedestrians with different physical and visual abilities.
- Keep interfaces simple and understandable.
- Consider regional languages and varying levels of digital literacy.
- Ensure important alerts are distinguishable and accessible.

### Honest Reporting
- Never fabricate testing results, performance metrics, or safety claims.
- Clearly document known limitations and incomplete functionality.
- Do not claim real-world accident prevention without supporting evidence.

### Open-Source Integrity
- Give appropriate credit to third-party libraries, datasets, APIs, and research.
- Respect the licenses of external dependencies and assets.
- Document significant third-party integrations.

## 5. Reporting Bugs & Suggesting Features

If you discover a bug or have an idea for improvement:

1. Check whether the issue already exists.
2. Open a GitHub Issue.
3. Provide a clear description of the problem or proposed feature.
4. Include reproduction steps, screenshots, or logs where appropriate.
5. Mention the expected behavior and actual behavior.

For safety-critical issues, explain the potential impact clearly.

Do not publicly disclose security vulnerabilities or exposed personal information. Contact the project maintainer privately instead.

## 6. Pull Request Guidelines

Before opening a pull request:

- Ensure your changes are based on the latest main branch.
- Keep changes focused and well documented.
- Verify that affected functionality works.
- Run available linting and build checks.
- Remove temporary files, debugging statements, and secrets.
- Describe what changed and why.
- Include screenshots for significant UI changes.

The project maintainer will review contributions based on code quality, project compatibility, and safety considerations.

## 7. Code of Conduct

All contributors are expected to follow the project's [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

Respectful collaboration, constructive feedback, and responsible development are essential to TRIKALA.

## 8. Acknowledgement

Every meaningful contribution helps improve TRIKALA.

Whether you contribute code, identify a bug, suggest an improvement, improve documentation, or share feedback, your efforts are appreciated.

**Let's work towards safer roads through responsible technology.**

Maintained by the TRIKALA project creator.
