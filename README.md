# TodoApp

![Version](https://img.shields.io/badge/version-1.6.0-blue)
![Angular](https://img.shields.io/badge/Angular-20-DD0031)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)
![PrimeNG](https://img.shields.io/badge/PrimeNG-20-green)
![Languages](https://img.shields.io/badge/languages-7-blue)
![Tests](https://img.shields.io/badge/tests-187-brightgreen)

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

### Interactive Task Dashboard

A collapsible dashboard above the task overview provides a real-time summary
of the complete task collection.

| Indicator | Information and action |
| --- | --- |
| Total tasks | Count all tasks; clear search and filters |
| Pending | Count pending tasks; activate the Pending status filter |
| In Progress | Count tasks in progress; activate the In Progress status filter |
| Completed | Count completed tasks; activate the Completed status filter |
| Overdue | Count overdue open tasks; activate the overdue date filter |
| Due today | Count tasks due today; activate the today date filter |
| Completion rate | Percentage of completed tasks with a visual progress bar |

- Automatically update statistics after changes to the task collection
- Calculate statistics independently of the currently visible task list
- Dashboard shortcuts replace existing search and filter criteria while preserving the selected sort order
- Highlight the dashboard indicator corresponding to the active filter, when applicable
- Preserve selection safety when changing filters
- Disable dashboard filter shortcuts during inline editing to protect unsaved changes
- Review local calendar dates periodically; defer date-based visibility changes during inline editing
- Responsive grid layout with a collapsible dashboard
- Keyboard-accessible controls and light and dark mode compatibility
- Localized labels and percentage formatting across all seven supported languages
- Display a zero completion rate when no tasks exist

### Global Task Search

- Real-time search across task titles, full descriptions, email addresses, assignees, and requesters
- Case-insensitive and accent-insensitive matching
- Multiple search terms combined across searchable fields
- Dynamic result counter showing matching tasks and the total task count
- Clear the search independently of the other filters

### Advanced Task Filtering

Five dropdown filters can be combined with each other and the global search:

| Filter | Available selections |
| --- | --- |
| Status | All statuses, Pending, In Progress, Completed |
| Priority | All priorities, Low, Medium, High |
| Assigned to | All assignees, Unassigned, existing assignees |
| Task from | All requesters, No requester, existing requesters |
| Due date | All due dates, overdue open tasks, due today, next 7 days, no due date |

- Assignee and requester options are generated from the stored tasks
- Overdue dates are evaluated by local calendar day and exclude completed tasks
- The next seven days include today and the following six days
- Reset all search and filter criteria with one action
- Distinguish an empty task list from a search or filter with no matching tasks
- Automatically deselect hidden tasks and restrict bulk deletion to visible tasks
- Translated filter labels and messages in all seven supported languages
- Search and filters are temporarily disabled during inline editing to protect unsaved changes

The stored task data is not changed by search or filtering.
The application periodically checks for a change of local calendar date and refreshes relative date filters, deferring changes while an inline editor is open.

### Interactive Column Sorting

Click any sortable table header to cycle through ascending, descending,
and original task order.

| Column | Sorting behavior |
| --- | --- |
| Task title | Locale-aware alphabetical and natural numeric ordering |
| Description | Locale-aware alphabetical ordering |
| E-Mail | Locale-aware alphabetical ordering |
| Priority | Low → Medium → High |
| Assigned to | Locale-aware alphabetical ordering |
| Task from | Locale-aware alphabetical ordering |
| Due date | Chronological ordering |
| Status | Pending → In Progress → Completed |

- Sort the currently visible tasks without mutating the original stored list
- Missing values remain at the end in both sort directions
- Equal values retain their original relative order
- Preserve task selections when changing the sort order
- Resetting the search and filters preserves the selected sort order
- Accessible table header buttons and sort state indicators
- Disable sorting while inline editing is in progress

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
- Translated dialog labels in all seven supported languages
- Integrated flag-based language selector in the creation dialog
- Preserve entered form data when changing the interface language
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

The application supports seven interface languages:

| Language | Native name | Code |
| --- | --- | --- |
| 🇬🇧 English | English | en |
| 🇫🇷 French | Français | fr |
| 🇮🇹 Italian | Italiano | it |
| 🇪🇸 Spanish | Español | es |
| 🇵🇹 Portuguese (Portugal) | Português | pt |
| 🇳🇱 Dutch | Nederlands | nl |
| 🇷🇴 Romanian | Română | ro |

- Reusable flag-based dropdown with native language names
- Language selection available in the task overview, detail view, and task creation dialog
- Shared language state across all three views
- Locally stored flag graphics with license and attribution files
- Type-safe language codes and validation of stored language preferences
- Automatic update of the document language attribute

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
when switching the interface language. Unsaved input in the task creation
dialog is also preserved during a language change.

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
- Localized tooltips and accessible button names across all seven supported languages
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
| TaskManagerComponent | Task overview, modal task creation, reactive search, filtering, sorting, dashboard integration, and management |
| TaskDashboard | Reusable standalone dashboard with reactive statistics and interactive filter shortcuts |
| TaskDetail | Dedicated task detail and editing view |
| LanguageSelector | Reusable language dropdown with flags and native names |

### Services

| Service | Responsibility |
| --- | --- |
| TaskService | Task management and LocalStorage persistence |
| ThemeService | Centralized light and dark mode management |
| LanguageService | Shared language state, locale configuration, translation access, and persistence |

### Additional Application Layers

| Layer | Responsibility |
| --- | --- |
| Task model | TypeScript interfaces and enums |
| Task filter utility | Pure functions for global search, person options, and combined task filtering |
| Task sort utility | Pure, locale-aware sorting and semantic ordering of task fields |
| Task dashboard statistics utility | Pure calculation of task totals, status counts, date-based counts, and completion ratio |
| Filter toolbar stylesheet | Dedicated responsive styling for search and filter controls |
| Application configuration | Global providers and library configuration |
| Router configuration | Navigation and route handling |
| Navigation guard | Protection against losing unsaved changes |
| Translation resources | Seven JSON-based interface translations |
| Flag assets | Local flag images and license information |
| Unit tests | Verification of application functionality |
| Translation tests | Verification of translation completeness and consistency |

The shared LanguageService serves all instances of LanguageSelector.
The service coordinates ngx-translate, PrimeNG calendar localization,
LocalStorage persistence, and the HTML document language attribute.
The previous English/French-only toggle has been removed.

The task overview uses Angular signals and computed values to derive
the visible task list from the complete task list, search query,
selected filters, and sort state. The filtering and sorting utilities
operate without mutating the stored tasks. The filter toolbar is styled
in a separate stylesheet, keeping the component styles within the
configured build budget without increasing the budget limits.

TaskDashboard receives the full task collection and reference date through
signal inputs. Its computed signals derive the displayed statistics, and
an output event communicates selected shortcuts to TaskManagerComponent.
The dashboard statistics utility reuses the established date-filter logic.
A periodic calendar-date check runs outside the Angular zone; the timer is
cleaned up using DestroyRef when the task manager is destroyed. Percentages
are formatted according to the current interface language using Intl.NumberFormat.

Flag graphics are included locally; see
[flag attribution](public/flags/README.txt),
[Apache license](public/flags/APACHE-LICENSE.txt), and
[Noto copyright information](public/flags/NOTO-COPYRIGHT.txt).

## 📂 Project Structure

```text
todoapp-public/
├── public/
│   ├── flags/
│   │   ├── gb.png
│   │   ├── fr.png
│   │   ├── it.png
│   │   ├── es.png
│   │   ├── pt.png
│   │   ├── nl.png
│   │   ├── ro.png
│   │   ├── APACHE-LICENSE.txt
│   │   ├── NOTO-COPYRIGHT.txt
│   │   └── README.txt
│   └── i18n/
│       ├── en.json
│       ├── fr.json
│       ├── it.json
│       ├── es.json
│       ├── pt.json
│       ├── nl.json
│       └── ro.json
├── src/
│   ├── app/
│   │   ├── guards/
│   │   │   ├── unsaved-changes-guard.ts
│   │   │   └── unsaved-changes-guard.spec.ts
│   │   ├── language-selector/
│   │   │   ├── language-selector.ts
│   │   │   ├── language-selector.html
│   │   │   ├── language-selector.css
│   │   │   └── language-selector.spec.ts
│   │   ├── services/
│   │   │   ├── language.ts
│   │   │   ├── language.spec.ts
│   │   │   ├── task.ts
│   │   │   ├── task.spec.ts
│   │   │   ├── theme.ts
│   │   │   └── theme.spec.ts
│   │   ├── task-dashboard/
│   │   │   ├── task-dashboard.ts
│   │   │   ├── task-dashboard.html
│   │   │   ├── task-dashboard.css
│   │   │   ├── task-dashboard-stats.ts
│   │   │   └── task-dashboard-stats.spec.ts
│   │   ├── task-detail/
│   │   │   ├── task-detail.ts
│   │   │   ├── task-detail.html
│   │   │   ├── task-detail.css
│   │   │   └── task-detail.spec.ts
│   │   ├── task-manager/
│   │   │   ├── task-manager.ts
│   │   │   ├── task-manager.html
│   │   │   ├── task-manager.css
│   │   │   ├── task-manager.spec.ts
│   │   │   ├── task-filter.ts
│   │   │   ├── task-filter.spec.ts
│   │   │   ├── task-filter-toolbar.css
│   │   │   ├── task-sort.ts
│   │   │   └── task-sort.spec.ts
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
theme management, search, filtering, sorting, dashboard statistics and
integration, and translation resources.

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

### Test Suite – Version 1.6.0

| Test suite | Number of tests |
| --- | ---: |
| App and routing | 4 |
| TaskManagerComponent | 47 |
| Task dashboard statistics | 6 |
| Task filtering utilities | 22 |
| Task sorting utilities | 8 |
| TaskDetail | 38 |
| TaskService | 17 |
| ThemeService | 12 |
| LanguageService | 18 |
| LanguageSelector | 6 |
| UnsavedChangesGuard | 4 |
| **Angular unit tests** | **182** |
| Translation consistency | 5 |
| **Total** | **187** |

The suite covers all seven supported languages, persistence of language
preferences, fallback behavior, calendar localization, native language
names, local flag paths, accessible dropdown labels, and shared language
state.

The task creation dialog is tested for validation, cancellation,
successful task creation, and preservation of unsaved input when the
language changes. Existing task-management, navigation, and theme tests
remain in place.

The search, filtering, and sorting tests cover accent-insensitive search,
multiple search terms, combined filters, calendar-date comparisons,
dynamic person options, no-match states, selection safety, and
ascending, descending, and original-order sorting. They also verify
that filtering and sorting preserve the original tasks and protect
unsaved inline edits.

Dashboard tests cover empty task lists, status counts, overdue open tasks,
tasks due today, completion ratios, and non-mutation of task data.
Integration tests verify the complete-list statistics, filter shortcuts,
sort preservation, updates after task creation or removal from the list,
inline-editing protection, dashboard expansion and collapse, localized
labels and percentages, and selection safety.

The current suite contains 182 Angular unit tests across eleven test
files and 5 additional translation tests, for a total of 187
automated tests.

### Testing History

| Release | Automated tests |
| --- | ---: |
| v1.1.0 | 4 |
| v1.2.0 | 88 |
| v1.3.0 | 96 |
| v1.3.1 | 101 |
| v1.4.0 | 119 |
| v1.5.0 | 172 |
| v1.6.0 | 187 |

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

### v1.6.0 – Interactive Task Dashboard

- Interactive dashboard showing six task counts and a completion-rate progress bar
- Counts based on the full task list, independent of filters
- Dashboard shortcuts integrated with existing search and filter controls
- Preserve sorting and safely deselect tasks hidden by a filter
- Overdue counts exclude completed tasks; date comparisons use local calendar days
- Periodic date refresh with timer cleanup and inline-editing protection
- Collapsible, responsive dashboard with accessible controls
- Seven translated interfaces and locale-aware percentage formatting
- Dedicated standalone component and pure statistics utility
- 15 additional automated tests: 6 statistics tests and 9 integration tests
- A total of 187 automated tests (182 Angular unit tests and 5 translation tests)
- No additional npm dependencies required
- Continued use of Angular 20

### v1.5.0 – Advanced Task Search, Filtering and Sorting

- Global real-time task search with case-insensitive and accent-insensitive matching
- Multiple search terms and a dynamic result counter
- Five combinable filters for status, priority, assignee, requester, and due date
- Dynamic person options derived from existing tasks
- Overdue, today, next seven days, and no-due-date selections
- Reset all search and filter criteria with one action
- Three-state sorting across eight table columns
- Locale-aware text sorting, semantic priority and status ordering, and chronological date sorting
- Missing values remain last in both sort directions
- Preservation of the original stored task order
- Protection against accidental bulk deletion of hidden tasks
- Search, filtering, and sorting disabled during inline editing
- Full multilingual support across seven languages
- Dedicated filtering and sorting utilities
- Separate filter toolbar stylesheet; component CSS budget respected without raising the limits
- 53 additional automated tests
- A total of 172 automated tests (167 Angular unit tests and 5 translation tests)
- No additional npm dependencies required
- Continued use of Angular 20

### v1.4.0 – Extended Multilingual Support

- Five additional languages: Italian, Spanish, Portuguese, Dutch, and Romanian
- Seven supported interface languages in total
- Reusable standalone flag-based language selector with native language names
- Language selection in the task overview, detail view, and task creation dialog
- Shared language state and persistent language preferences
- Preserve unsaved form data when switching languages in the creation dialog
- Localized calendars and date pickers for all seven languages
- Type-safe language codes and fallback handling
- Automatic document language updates
- Local flag assets with license and copyright information
- Removal of the legacy English/French toggle
- Translation key and interpolation consistency tests across all seven languages
- 18 additional Angular unit tests
- A total of 119 automated tests (114 Angular unit tests and 5 translation tests)
- No additional npm dependencies required for this feature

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

- Task grouping
- Additional interface languages as needed
- Further dashboard enhancements and optional visual reports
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
