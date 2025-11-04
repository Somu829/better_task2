Task Management Application

A simple task management application that allows users to perform CRUD (Create, Read, Update, Delete) operations on tasks and comments. The backend is built using Flask and Flask-SQLAlchemy, and the frontend is built with React.

This repository demonstrates a full-stack approach, with the frontend and backend communicating via HTTP APIs.

Features

Tasks CRUD Operations:

Add, edit, delete tasks.

View a list of tasks with their titles and descriptions.

Comments CRUD Operations:

Add, edit, delete comments on tasks.

View all comments for a given task, sorted by creation date.

Automated Tests:

Includes tests for backend APIs using pytest.


/task-management-app
├── /backend
│   ├── /app.py                # Flask app with CRUD endpoints for tasks and comments
│   ├── /models.py             # SQLAlchemy models for Task and Comment
│   ├── /conftest.py           # Test setup with pytest
│   ├── /test_tasks.py         # Automated tests for tasks
│   ├── /test_comments.py      # Automated tests for comments
├── /frontend
│   ├── /src
│   │   ├── /TaskForm.js       # React component for adding/editing tasks
│   │   ├── /TaskList.js       # React component for listing tasks
│   │   ├── /App.js            # Main React component
│   └── /public
│       ├── /index.html        # HTML template
└── /README.md                 # This README file

