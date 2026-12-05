 🤖 AI-Based Task Manager

📌 Project Overview

The AI-Based Task Manager is a modern and intelligent task management web application designed to help users organize, manage, and track their daily activities efficiently.

The application provides a user-friendly interface that allows users to create tasks, set priorities, manage deadlines, and monitor their productivity. It uses Supabase as the backend database to store task information and Anonymous Authentication to allow users to access the application without email or password registration.

 🎯 Objectives

- To simplify daily task management.
- To improve productivity and time management.
- To organize tasks based on priority.
- To provide an interactive and user-friendly interface.
- To store task information securely using Supabase.
- To implement anonymous user authentication.
- To explore the use of Artificial Intelligence in task management.

 🛠️ Technologies Used

- HTML5 – Structure of the website.
- CSS3 – Styling, animations, and responsive design.
- JavaScript – Interactive functionality and task management.
- Supabase – Backend database and authentication.
- PostgreSQL – Database management.
- Anonymous Authentication – User authentication without email registration.
- Row Level Security (RLS) – Protecting user-specific task data.

 ✨ Key Features

- Modern and futuristic user interface.
- Add, view, update, and delete tasks.
- Organize tasks according to priority.
- Set task deadlines.
- Mark tasks as completed.
- Search and sort tasks.
- Interactive productivity dashboard.
- Daily progress tracking.
- Anonymous user authentication.
- Supabase database integration.
- Secure user-specific task management.
- Smart task priority suggestions.
- Focus timer for productivity.

🗄️ Database

The application uses Supabase PostgreSQL as its database.

**Table Name: tasks**

The tasks table contains the following fields:

- id – Unique task identification.
- user_id – Unique authenticated user identification.
- title – Name of the task.
- description – Details about the task.
- due_date – Task deadline.
- priority – Task priority level.
- is_completed – Task completion status.
- created_at – Task creation date and time.

Row Level Security (RLS) is enabled to ensure that users can access and manage only their own tasks.

 🔐 Authentication

The application uses Supabase Anonymous Authentication.

Users can access the application without creating an account using an email address or password. Supabase automatically generates a unique user ID for each anonymous user.

This user ID is used to associate tasks with the correct user.

 📂 Project Structure

```text
AI-Based-Task-Manager/
│
├── index.html
├── style.css
├── script.js
├── supabase.js
└── README.md
```

 🚀 How to Run the Project

1. Open the project folder in Visual Studio Code.
2. Configure the Supabase project.
3. Create the tasks table using SQL in Supabase.
4. Enable Anonymous Authentication.
5. Add the Supabase Project URL and Publishable Key in supabase.js.
6. Install the Live Server extension in VS Code.
7. Open index.html using Live Server.
8. Start creating and managing your tasks.

💻 Database Operations

The application supports the following CRUD operations:

- **Create:** Add new tasks to the database.
- **Read:** Retrieve and display saved tasks.
- **Update:** Modify task details and completion status.
- **Delete:** Remove tasks from the database.

🔮 Future Enhancements

- AI-powered task recommendations.
- Automatic task prioritization.
- Smart scheduling and reminders.
- Voice-based task management.
- Calendar integration.
- Productivity analytics and reports.
- Integration with advanced AI models.

 🎓 Conclusion

The AI-Based Task Manager aims to make everyday task management easier, smarter, and more organized. This project demonstrates the use of HTML, CSS, JavaScript, and Supabase to develop a modern web application with database integration and anonymous authentication.

It helps users manage their daily activities efficiently while exploring the potential of Artificial Intelligence in improving productivity.

---
