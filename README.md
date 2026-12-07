# TodoApp

![Version](https://img.shields.io/badge/version-1.1.0-blue)
![Angular](https://img.shields.io/badge/Angular-20-DD0031)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)
![PrimeNG](https://img.shields.io/badge/PrimeNG-20-10B981)
![Tests](https://img.shields.io/badge/tests-4%20passed-brightgreen)

A modern task management application built with **Angular, TypeScript, and PrimeNG**.

This project is continuously evolving as part of my Angular and TypeScript learning journey, with a focus on modern frontend development, component architecture, routing, usability, and maintainable source code.

## 🌍 Live Demo

Try the application directly in your browser:

**[Launch TodoApp](https://benjamin-mester.github.io/todoapp-public/)**

## ✨ Features

### Task Management

- Create, edit, and delete tasks
- Enter task titles and descriptions
- Assign tasks using free-text input
- Specify the task origin using free-text input
- Set task priorities and due dates
- Track task status (Pending, In Progress, Completed)
- Mark tasks as completed and reopen them
- Delete multiple tasks with confirmation
- Validate required fields and email addresses
- Automatically save tasks using browser LocalStorage

### Routing & Navigation

- Hash-based routing for GitHub Pages compatibility
- Direct task selection through URL parameters
- Clickable task rows with automatic URL navigation
- Visual highlighting of the currently selected task
- Toggle task selection by clicking the same row again
- Automatic URL cleanup after single or bulk deletion
- Validation of task ID formats
- Existence checks for requested tasks
- Automatic redirection for invalid or non-existent task IDs
- Wildcard routing for unknown URL paths

### User Experience

- Light and dark mode
- Interactive row hover effects
- Pointer cursors for clickable task rows
- Visual feedback for completed tasks
- Centralized toast notifications
- Warning messages for invalid task IDs and unknown routes
- Confirmation dialogs for deletion operations
- Prevention of unintended navigation during task editing
- Independent checkbox and action button interactions

## 🛠️ Technologies

- Angular 20
- TypeScript
- PrimeNG
- PrimeIcons
- Angular Reactive Forms
- Angular Signals
- Angular Router
- Dependency Injection
- HTML and CSS
- Tailwind CSS
- Browser LocalStorage
- Vitest
- Git and GitHub
- GitHub Pages

## 🏗️ Application Architecture

The application follows a component-based architecture with a separation of responsibilities.

- **App Component:** Application entry point, router outlet, and global toast notifications.
- **Task Manager Component:** Task management, reactive forms, user interactions, and route-based task selection.
- **Task Service:** Centralized task management and LocalStorage persistence.
- **Task Model:** TypeScript interfaces and enums defining the task data structure.
- **Angular Router:** Navigation, dynamic route parameters, and fallback routing.

## 💻 Run Locally

Clone the repository:

```bash
git clone https://github.com/Benjamin-Mester/todoapp-public.git
```

Navigate into the project directory:

```bash
cd todoapp-public
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Open `http://localhost:4200/` in your browser.

## 🔨 Production Build

Create a production build:

```bash
npm run build
```

The generated application files are available in the `dist/` directory.

## 🧪 Unit Tests

Run the automated unit tests:

```bash
npm test -- --watch=false
```

### Release v1.1.0 Test Results

- 3 test files passed
- 4 unit tests passed
- No test failures

## 💾 Data Storage

Tasks are stored locally in your browser using LocalStorage.

No account or external database is required. Task data is not automatically synchronized between browsers or devices.

Direct task URLs only work when the corresponding task exists in the browser's LocalStorage.

Version 1.1.0 includes backward-compatible data migration for previously stored task assignment and task origin objects, converting them into the new free-text format.

## 📦 Releases

### v1.1.0 – Enhanced Task Management & Navigation

#### New Features

- Replaced the Assign to dropdown with a free-text input.
- Replaced the Task from dropdown with a free-text input.
- Added backward-compatible LocalStorage data migration.
- Introduced hash-based routing.
- Added task ID validation and existence checks.
- Implemented automatic redirection for invalid task URLs.
- Added clickable task rows and route-based highlighting.
- Introduced hover effects for light and dark mode.
- Added toggle functionality for task selection.
- Implemented automatic URL cleanup after single and bulk deletion.
- Added wildcard routing with warning notifications.
- Centralized toast notifications.

#### Code Quality & Maintainability

- Significantly reduced the previously extensive source code comments.
- Retained only essential comments and documentation.
- Improved source code readability and maintainability.
- Reduced unnecessary documentation overhead within implementation files.
- Updated the unit test configuration to support global toast notifications.
- Successfully completed the production build and all automated unit tests.

#### Security & Dependency Maintenance

- Updated Angular framework packages from version 20.3.31 to 20.3.36.
- Updated Angular CLI and Angular Build from version 20.3.37 to 20.3.43.
- Applied compatible dependency security updates.
- Reduced the total number of reported vulnerabilities from 34 to 15 (55.9% reduction).
- Resolved all known vulnerabilities reported by npm audit in production dependencies at the time of verification.
- Maintained compatibility with Angular 20 and the existing application architecture.
- Intentionally avoided forced dependency upgrades and breaking framework changes.
- Remaining development dependency vulnerabilities will be addressed in future maintenance updates.

#### v1.0.0 – Initial Public Release

- Initial public version of the TodoApp.
- Core task management functionality.
- Reactive forms and input validation.
- Task priorities and status management.
- Single and bulk deletion.
- Light and dark mode.
- LocalStorage persistence.
- GitHub Pages deployment.

Visit the [Releases page](https://github.com/Benjamin-Mester/todoapp-public/releases) for published versions.

## 🚀 Future Development

Planned features and improvements include:

- Dedicated task detail view
- Advanced search and filtering
- Task dashboard and statistics
- Improved accessibility
- Further component architecture improvements
- Extended automated test coverage
- Backend integration
- Centralized database storage

This project will continue to evolve as part of my Angular and TypeScript learning journey.