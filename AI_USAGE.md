
# AI Usage Documentation

## AI Tool Used

ChatGPT

## How I Used AI

I used ChatGPT to help me develop the Smart Task Manager application. I already had an Employee Task Manager project from my previous assignment, so I used that project as a starting point.

I shared the new assignment requirements with ChatGPT and asked for step-by-step guidance. Instead of developing the entire application at once, I completed each feature separately and tested it before moving to the next step.

## Prompts and Requests

Some of the requests I made to ChatGPT were:

- Compare my previous project with the new assignment requirements.
- Provide a step-by-step implementation plan.
- Help me update the task data model.
- Guide me in creating a form with title, description, priority and due date.
- Help me implement edit functionality and validation.
- Guide me in adding task filters and statistics.
- Help me organize the code into reusable components.
- Guide me in testing the application and checking TypeScript errors.

## Files Created or Modified

| File | Purpose |
|---|---|
| task.ts | Updated the task data model |
| TaskForm.tsx | Created the add and edit task form |
| TaskCard.tsx | Displayed task details and action buttons |
| TaskFilter.tsx | Added status filters |
| TaskList.tsx | Displayed the filtered tasks |
| TaskStats.tsx | Displayed task counts |
| page.tsx | Managed application state and task operations |
| README.md | Prepared project documentation |

## Problems Faced and Solutions

While copying my previous project, I faced some confusion with the Git remote connection. With the help of ChatGPT, I checked and corrected the Git configuration.

My previous project used a boolean value for task completion. The new assignment required Pending and Completed statuses, along with additional task fields. I updated the data model and related components with guidance from ChatGPT.

## How I Verified the Code

After implementing each feature, I ran the application on localhost and checked whether it was working correctly.

I tested:

- Adding new tasks
- Empty and invalid title validation
- Editing and deleting tasks
- Changing task status
- Filtering tasks
- Updating task counts
- Desktop and mobile layouts

I also ran the TypeScript verification and production build commands.

## What I Learned

Through this assignment, I improved my understanding of:

- Managing React state using useState.
- Creating controlled form inputs.
- Passing data between components using props.
- Using map() and filter() for task operations.
- Updating arrays without directly modifying the original state.
- Creating reusable React components.
- Validating user inputs.
- Testing and organizing a React application.

## My Experience Using AI

ChatGPT helped me understand the implementation steps and React concepts. I used the suggested code, integrated it into my project and tested each feature myself.

This assignment helped me gain more practical experience with React, TypeScript and Next.js. I am still learning these technologies, and working step by step helped me understand how the application works.