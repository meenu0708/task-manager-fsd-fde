

# Smart Task Manager

## Project Overview

Smart Task Manager is a responsive task management
application developed as part of my AI Forward Deployed
Engineering course.

The application allows users to create, edit, delete,
filter and track daily employee tasks using React state.

## Features

- Create tasks with title, description, priority and due date.
- Edit existing task details.
- Delete tasks.
- Change task status between Pending and Completed.
- Filter tasks by All, Pending and Completed.
- Display total, completed and pending task counts.
- Validate task titles with a minimum of 3 characters.
- Display validation errors and empty-state messages.
- Reset the form after successful submission.
- Responsive desktop and mobile interface.
- Reusable React components.

## Technology Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Git and GitHub

## Installation and Running

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open http://localhost:3000 in your browser.

## Project Structure

- app/page.tsx - Main application and state management
- app/layout.tsx - Application layout
- app/globals.css - Global styles
- types/task.ts - Task data model
- components/TaskForm.tsx - Add and edit task form
- components/TaskCard.tsx - Individual task display
- components/TaskList.tsx - Filtered task list
- components/TaskFilter.tsx - Status filter buttons
- components/TaskStats.tsx - Task statistics

## React Concepts Used

- useState
- Controlled form inputs
- Component props
- Callback functions
- Conditional rendering
- Array map() and filter()
- Immutable state updates
- Unique keys
- Form validation

## Testing

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Add valid task | Task added | Task added | Pass |
| Empty title | Error and no new task | Error displayed, no task added | Pass |
| Whitespace title | Input rejected | Input rejected | Pass |
| Short title | Validation error | Error displayed | Pass |
| Edit task | Details updated | Details updated | Pass |
| Toggle status | Status and counts updated | Updated correctly | Pass |
| Delete task | Task removed | Task removed | Pass |
| Pending filter | Only pending tasks | Correct tasks displayed | Pass |
| Completed filter | Only completed tasks | Correct tasks displayed | Pass |
| All filter | All tasks displayed | All tasks displayed | Pass |
| Empty state | Message displayed | Message displayed | Pass |
| Responsive layout | Mobile-friendly layout | Layout adjusted | Pass |

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Validation Error
![Validation Error](screenshots/validation.png)

### Edit Task
![Edit Task](screenshots/edit-task.png)

### Mobile View
![Mobile View](screenshots/mobile-view.png)

## Known Limitations

- Tasks are stored in React state.
- Tasks reset when the page is refreshed.
- No backend or database is connected.
- No user authentication is implemented.

## Future Improvements

- LocalStorage persistence
- Search and sorting
- Database integration
- User authentication

## Developer

Meenu Mohan

AI Forward Deployed Engineering Student
