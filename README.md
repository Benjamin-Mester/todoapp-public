# TodoApp

![Version](https://img.shields.io/badge/version-1.3.1-blue)
![Angular](https://img.shields.io/badge/Angular-20-DD0031)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)
![PrimeNG](https://img.shields.io/badge/PrimeNG-20-green)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-blue)
![Tests](https://img.shields.io/badge/tests-101-brightgreen)

A modern multilingual task management application built with
**Angular, TypeScript, and PrimeNG**.

This project is part of my Angular and TypeScript learning journey,
with a focus on component-based architecture, reactive forms,
routing, internationalization, state management, automated testing,
and professional Git and GitHub workflows.

## 🌍 Live Demo

Try the application directly in your browser:

**[Launch TodoApp](https://benjamin-mester.github.io/todoapp-public/)**

No installation or user account is required.

## ✨ Features

### Task Management

- Create, edit, and delete tasks
- Add task titles and descriptions
- Assign tasks to users using free-text input
- Specify task origin using free-text input
- Add required email addresses with validation
- Set task priorities and due dates
- Track task creation dates
- Manage task status:
  - Pending
  - In Progress
  - Completed
- Mark tasks as completed and reopen them
- Select and delete multiple tasks with confirmation
- Validate required fields and email addresses
- Automatically persist tasks using browser LocalStorage

### Task Creation Dialog

- Centrally positioned "Create new task" button above the task table
- Modal task creation form instead of a permanently visible input form
- More space for viewing and managing existing tasks
- Responsive two-column form, switching to one column on smaller screens
- Due date field and dialog action buttons aligned on the same row on wider screens
- Close the dialog automatically after successful task creation
- Keep the dialog open when validation fails
- Cancel or close the dialog to discard unsaved input
- Reset the form before creating another task
- English and French dialog labels
- Light and dark mode compatibility

### Task Detail View

- Dedicated detail page for individual tasks
- Access individual tasks through their unique URL
- Display all relevant task information
- Display full task descriptions with intentional line breaks preserved and without template-generated leading blank lines
- Edit tasks directly within the detail view
- Save or cancel changes
- Change task status directly from the detail view
- Delete individual tasks with confirmation
- Navigate back to the task overview
- Protect unsaved changes using an Angular navigation guard
- Maintain consistent styling between overview and detail pages

### Routing and Navigation

- Angular Router integration
- Hash-based routing for GitHub Pages compatibility
- Route-based task selection
- Clickable task rows
- Visual highlighting of selected tasks
- Dedicated task detail routes
- Validation of task IDs
- Verification that requested tasks exist
- Automatic redirection for invalid task IDs
- Wildcard routing for unknown URLs
- Localized warning messages for invalid navigation

### Multilingual Support

The application supports two interface languages:

| Language | Code |
| --- | --- |
| English | EN |
| French | FR |

- Switch languages dynamically without reloading the application
- Automatically remember the selected language
- English fallback language
- Centralized translation management using ngx-translate
- Separate JSON translation files
- Translated task overview and detail view
- Translated buttons, labels, and placeholders
- Translated task statuses and priorities
- Translated validation messages
- Translated toast notifications
- Translated confirmation dialogs
- Translated routing warnings
- Localized calendars and date pickers
- Automated translation consistency checks

User-entered task names and descriptions remain unchanged
when switching the interface language.

### User Experience

- Light and dark mode
- Centralized theme management
- Persistent theme preferences
- Consistent color schemes across application views
- Responsive task detail layout
- Interactive PrimeNG components
- Visual status and priority indicators
- Hover effects for clickable task rows
- Compact icon-only task action buttons with consistent sizing
- Localized tooltips and accessible button names in English and French
- Task description previews limited to three lines and a maximum width of 300 px
- Long words wrap within description previews; full descriptions remain available when viewing or editing tasks
- Toast notifications
- Confirmation dialogs
- Form validation feedback

## 🛠️ Technologies

- Angular 20
- TypeScript
- PrimeNG 20
- PrimeIcons
- Angular Standalone Components
- Angular Reactive Forms
- Angular Signals
- Angular Router
- Angular Dependency Injection
- Angular Navigation Guards
- Angular HttpClient
- ngx-translate
- RxJS
- HTML and CSS
- Tailwind CSS
- Browser LocalStorage
- Vitest
- Node.js Test Runner
- Git and GitHub
- GitHub Pages

## 🏗️ Application Architecture

The application separates presentation, business logic,
application state, routing, and persistent storage.

### Main Components

| Component | Responsibility |
| --- | --- |
| App | Root component, language initialization and router outlet |
| TaskManagerComponent | Task overview, modal task creation and management |
| TaskDetail | Dedicated task detail and editing view |

### Services

| Service | Responsibility |
| --- | --- |
| TaskService | Task management and LocalStorage persistence |
| ThemeService | Centralized light and dark mode management |
| LanguageService | Language selection and localization |

### Additional Application Layers

| Layer | Responsibility |
| --- | --- |
| Task model | TypeScript interfaces and enums |
| Application configuration | Global providers and library configuration |
| Router configuration | Navigation and route handling |
| Navigation guard | Protection against losing unsaved changes |
| Translation resources | English and French interface translations |
| Unit tests | Verification of application functionality |
| Translation tests | Verification of translation completeness and consistency |

## 📂 Project Structure

```text
todoapp-public/
├── public/
│   └── i18n/
│       ├── en.json
│       └── fr.json
├── src/
│   ├── app/
│   │   ├── guards/
│   │   │   ├── unsaved-changes-guard.ts
│   │   │   └── unsaved-changes-guard.spec.ts
│   │   ├── services/
│   │   │   ├── language.ts
│   │   │   ├── language.spec.ts
│   │   │   ├── task.ts
│   │   │   ├── task.spec.ts
│   │   │   ├── theme.ts
│   │   │   └── theme.spec.ts
│   │   ├── task-detail/
│   │   │   ├── task-detail.ts
│   │   │   ├── task-detail.html
│   │   │   ├── task-detail.css
│   │   │   └── task-detail.spec.ts
│   │   ├── task-manager/
│   │   │   ├── task-manager.ts
│   │   │   ├── task-manager.html
│   │   │   ├── task-manager.css
│   │   │   └── task-manager.spec.ts
│   │   ├── todo/
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.css
│   │   ├── app.spec.ts
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   └── task.model.ts
│   ├── main.ts
│   ├── index.html
│   └── styles.css
├── tests/
│   └── translations.test.mjs
├── angular.json
├── package.json
├── package-lock.json
└── README.md
```

## 💻 Run Locally

### Prerequisites

- Node.js
- npm
- Git

The application was developed and tested using:

| Technology | Version |
| --- | --- |
| Node.js | 24.14.1 |
| npm | 11.12.1 |
| Angular | 20.3.36 |
| Angular CLI | 20.3.43 |
| TypeScript | 5.9.3 |
| ngx-translate | 18.1.0 |

### Installation

Clone the repository:

```bash
git clone https://github.com/Benjamin-Mester/todoapp-public.git
```

Navigate into the project directory:

```bash
cd todoapp-public
```

Install the dependencies using the committed lock file:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Open the following address in your browser:

```text
http://localhost:4200/
```

## 📦 Production Build

Generate an optimized production build:

```bash
npx ng build
```

The build output is generated in:

```text
dist/todoapp/
```

## 🧪 Automated Testing

The application includes automated tests for services,
components, routing, navigation guards, language management,
theme management, and translation resources.

### Angular Unit Tests

Run all Angular unit tests:

```bash
npx ng test --watch=false
```

### Translation Tests

Run the additional translation consistency tests:

```bash
node --test tests/translations.test.mjs
```

The translation tests verify:

- Valid and non-empty translation strings
- Identical translation key sets across supported languages
- Matching interpolation parameters
- Availability of translation keys referenced by the application
- Availability of dynamic task status and priority translations

### Test Suite – Version 1.3.1

| Test suite | Number of tests |
| --- | ---: |
| App and routing | 4 |
| TaskManagerComponent | 14 |
| TaskDetail | 38 |
| TaskService | 17 |
| ThemeService | 12 |
| LanguageService | 7 |
| UnsavedChangesGuard | 4 |
| Translation consistency | 5 |
| **Total** | **101** |

The task creation dialog is covered by eight additional tests for
initial visibility, opening, required fields, invalid email addresses,
whitespace-only titles, successful creation, cancellation, and close events.

Five additional task manager tests cover icon-only actions with accessible
names, dynamic translation of action titles and accessible names, the reopen
icon for completed tasks, inline editing and cancellation, and preservation
of full task descriptions.

The current suite contains 96 Angular unit tests and 5 translation tests.

### Testing History

| Release | Automated tests |
| --- | ---: |
| v1.1.0 | 4 |
| v1.2.0 | 88 |
| v1.3.0 | 96 |
| v1.3.1 | 101 |

The expanded test suite helps prevent regressions and supports
the continuous development of the application.

## 🔒 Dependency Management

The project uses npm and a committed package-lock.json file
to support reproducible dependency installation.

Production dependencies can be checked using:

```bash
npm audit --omit=dev
```

All dependencies, including development tools, can be checked using:

```bash
npm audit
```

At the time of the v1.2.0 release preparation, npm reported
no known vulnerabilities in the production dependency tree.

Known vulnerabilities remain in the development dependency tree.
These are monitored separately to avoid uncontrolled breaking
changes to the Angular 20 development environment.

## 💾 Data Storage

Tasks are stored locally in the browser using LocalStorage.

The application also stores the selected language and theme
preferences locally.

- No backend or external database is required
- No user account is required
- Task data is not automatically synchronized between
  different browsers or devices
- Data remains available after refreshing the application
- Clearing browser site data removes locally stored information

The application also supports the migration of older task data
containing object-based assignment and task-origin values
to the current free-text format.

## 🚀 Deployment

The public application is hosted using GitHub Pages.

The deployment uses Angular hash-based routing and a
repository-specific base URL.

For repository maintainers, the application can be deployed using:

```bash
npx ng deploy --base-href=/todoapp-public/
```

The compiled application is published to the gh-pages branch.

## 📋 Release History

### v1.3.1 – Task Manager UI Refinements

- Compact icon-only task actions for viewing, editing, completing, reopening, and deleting tasks
- Consistent button sizing and localized tooltips and accessible names
- Limited description previews with wrapping for long text
- Full task descriptions preserved in storage, detail view, and editing forms
- Reduced minimum table width for a more compact task overview
- Improved alignment of the due date field and action buttons in the task creation dialog
- Responsive single-column layout on smaller screens
- Fixed unwanted leading blank lines in the detail view description
- Consistent behavior in English and French and in light and dark mode
- Five additional Angular unit tests
- A total of 101 automated tests (96 Angular unit tests and 5 translation tests)
- No additional npm dependencies required

### v1.3.0 – Modal Task Creation and Improved Overview

- Centrally positioned "Create new task" button
- Dedicated PrimeNG modal task creation dialog
- More space for existing tasks in the overview
- Responsive task creation form
- Automatic dialog closure after successful task creation
- Form validation without closing the dialog
- Cancellation and automatic form reset
- English and French dialog translations
- Light and dark mode compatibility
- Eight additional Angular unit tests
- A total of 96 automated tests (91 Angular unit tests and 5 translation tests)
- No additional npm dependencies required
- Continued use of Angular 20

### v1.2.0 – Task Detail View and Multilingual Support

Major functional and architectural improvements:

- Dedicated task detail view
- Direct task editing within the detail view
- Task status management from the detail view
- Task deletion from the detail view
- Protection against losing unsaved changes
- Centralized theme management
- Consistent light and dark mode styling
- English and French language support
- Dynamic language switching
- Persistent language preferences
- Centralized JSON-based translation resources
- Localized calendars and date pickers
- Localized notifications and confirmation dialogs
- Localized form validation and routing warnings
- Improved source code formatting
- Expanded service and component unit tests
- Automated translation consistency tests
- A total of 88 automated test cases
- Continued use of Angular 20

### v1.1.0 – Enhanced Task Management and Navigation

- Free-text task assignment
- Free-text task origin
- Migration of older stored task data
- Improved task ID validation
- Task existence checks
- Route-based task selection
- Clickable task rows
- Visual highlighting of selected tasks
- Hover effects
- Automatic redirection for invalid task IDs
- Wildcard routing with warning messages
- Improved routing and notification handling
- Updated Angular dependencies
- Dependency security improvements
- Improved unit test configuration
- Reduced extensive source code comments to a limited
  number of meaningful comments
- Improved source code readability

### v1.0.0 – Initial Public Release

- Initial public release of TodoApp
- Basic task creation, editing, and deletion
- Task priorities and status management
- Task assignment and due dates
- Multiple task selection and deletion
- Form validation
- Light and dark mode
- Browser LocalStorage persistence
- GitHub Pages deployment

Visit the
[Releases page](https://github.com/Benjamin-Mester/todoapp-public/releases)
for published versions.

## 🔮 Future Development

Potential future improvements include:

- Additional interface languages
- Advanced task filtering and searching
- Task sorting and grouping
- Dashboard and task statistics
- Task categories and tags
- Data import and export
- Improved accessibility
- Further responsive design improvements
- Additional automated tests
- Continuous dependency maintenance

## 👨‍💻 About This Project

Developed by Benjamin Mester.

This project will continue to evolve as part of my Angular
and TypeScript learning journey, with a focus on clean architecture,
maintainable source code, reliable testing, and modern web
development practices.
