# Vistula Task Manager Extended

**Student ID:** 74025

## Project Overview

Vistula Task Manager Extended is a web-based task management application developed using HTML, CSS, JavaScript, and Supabase.

The application allows users to organize tasks into categories, manage their completion status, and view task statistics.

## Application Features

- **Create Categories:** Add new categories to organize tasks.
- **Create Tasks:** Add tasks with a title, optional description, and category.
- **Edit Tasks:** Change task titles.
- **Delete Tasks:** Remove tasks from the database.
- **Task Status:** Mark tasks as completed or incomplete.
- **Change Categories:** Assign tasks to different categories.
- **Filter Tasks:** Filter tasks by category and completion status.
- **Statistics Dashboard:** View total tasks, completed tasks, incomplete tasks, completion rate, and tasks per category.
- **Refresh Statistics:** Reload statistics from the database.

## Project Structure

| File | Description |
|---|---|
| `index.html` | Main task management interface |
| `statistics.html` | Task statistics dashboard |
| `app.js` | Application logic and Supabase API operations |
| `config.json` | Supabase connection configuration |
| `database.sql` | Database permissions |
| `info.json` | Application information and student ID |
| `README.md` | Project documentation |

## Database Structure

The application uses a PostgreSQL database hosted on Supabase.

### 1. `categories`

- `id` (`BIGINT`, Primary Key, auto-generated)
- `name` (`TEXT`, Required)

### 2. `tasks`

- `id` (`BIGINT`, Primary Key, auto-generated)
- `title` (`TEXT`, Required)
- `description` (`TEXT`, Optional)
- `completed` (`BOOLEAN`, Default `false`)
- `category_id` (`BIGINT`, Foreign Key referencing `categories.id`)

## Relationship Between Tasks and Categories

There is a **one-to-many (1:N)** relationship between `categories` and `tasks`.

- One category can contain multiple tasks.
- Each task can be assigned to a category through the `category_id` column.

## Supabase Configuration

The application connects to Supabase using the REST API.

The connection settings are stored in `config.json`:

- `supabaseUrl`: Supabase project URL.
- `supabaseAnonKey`: Public anonymous API key.

Database access permissions and Row Level Security (RLS) policies must be configured correctly.

## Example REST API Requests

All requests are sent to:

`https://vxuaoehwnisomymbnxst.supabase.co/rest/v1`

Requests use the `apikey` header for authentication.

- **Get all categories:** `GET /categories?select=*`
- **Create a category:** `POST /categories` with body `{"name":"Urgent"}`
- **Get all tasks:** `GET /tasks?select=*,categories(name)`
- **Create a task:** `POST /tasks`
- **Filter tasks by category:** `GET /tasks?category_id=eq.1`
- **Filter incomplete tasks:** `GET /tasks?completed=eq.false`
- **Update a task:** `PATCH /tasks?id=eq.1`
- **Delete a task:** `DELETE /tasks?id=eq.1`

## Running the Application Locally

1. Clone the repository:

   `git clone https://github.com/vistula-team-project-74025/vistula-task-manager-extended.git`

2. Open the project folder in Visual Studio Code.
3. Make sure `config.json` contains the correct Supabase URL and public API key.
4. Install and run the VS Code Live Server extension.
5. Open `index.html` using Live Server.
6. Navigate to the Statistics page using the Statistics link.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Supabase
- PostgreSQL
- Git and GitHub
- Visual Studio Code

## GitHub Repository

[https://github.com/vistula-team-project-74025/vistula-task-manager-extended](https://github.com/vistula-team-project-74025/vistula-task-manager-extended)

## Merged Pull Requests

- **Partner's contribution to this repository (`statistics.html`):** [Pull Request #1](https://github.com/Kamal-Abbasli-73740/vistula-task-manager-extended/pull/1)
- **My contribution to partner's repository (`statistics.html`):** [Pull Request #1](https://github.com/vistula-team-project-74025/vistula-task-manager-extended/pull/1)
