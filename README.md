
# TraibeTech CMS - Content Management System

![TraibeTech CMS Screenshot](https://i.postimg.cc/xC9jngFS/image.png)

This repository contains the source code for the TraibeTech CMS, a mini-Content Management System built as a full-stack project. The application allows users to create, manage, and edit blog articles in a simple and intuitive interface.

## Core Features

- **Full CRUD Operations**: Create, read, update, and delete articles.
- **Dual Views**: Seamlessly switch between an `Editor View` and a comprehensive `Article List View`.
- **Rich Text Editor**: A markdown-enabled text editor for writing content.
- **Tree-Structured Navigation**: Articles are organized by category in a collapsible side navigation tree for easy access.
- **Table-Based Management**: The list view provides a clear, sortable table of all articles with quick access to edit them.
- **API-Driven**: The frontend is decoupled from the backend, communicating via a RESTful API built with Remix resource routes.

---

## Tech Stack

This project uses a modern, full-stack JavaScript setup:

- **Framework**: [Remix](https://remix.run/) (+ React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database ORM**: [Prisma](https://www.prisma.io/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (Supabase is recommended for easy setup)
- **Deployment**: [Vercel](https://vercel.com/)

---

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

Make sure you have the following installed on your machine:

- [Node.js](https://nodejs.org/en/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A running PostgreSQL database instance.

### 1. Set Up the Database

We recommend using [Supabase](https://supabase.com/) for a free and easy-to-manage PostgreSQL database.

1. Go to [Supabase](https://supabase.com/) and create a new project.
2. Once the project is created, navigate to **Project Settings** > **Database**.
3. Under **Connection string**, find the URI that starts with `postgresql://`.
4. Copy this URI. You will need it for your environment variables.

### 2. Local Setup Instructions

Now, let's get the application code running.

1. **Clone the repository:**

    ```bash
    git clone https://github.com/eunit99/traibetech-cms.git
    cd traibetech-cms
    ```

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Set up environment variables:**
    - Create a `.env` file in the root of the project by copying the example file:

      ```bash
      cp .env.example .env
      ```

    - Open the new `.env` file and replace the placeholder with the database connection string you copied from Supabase:

      ```txt
      DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@[HOST]/postgres"
      ```

4. **Run the database migration:**
    - Prisma will use the schema defined in `prisma/schema.prisma` to create the `Article` table in your database.

    ```bash
    npx prisma db push
    ```

    You should see a message confirming that your database is now in sync with the schema.

5. **Start the development server:**

    ```bash
    npm run dev
    ```

The application should now be running at [http://localhost:3000](http://localhost:3000).

---

## API Endpoints

The application exposes a set of RESTful API endpoints for managing articles. These are implemented as Remix resource routes.

#### Fetch All Articles

- **Endpoint**: `GET /api/articles`
- **Description**: Retrieves a list of all articles, ordered by the last update time.
- **Success Response** (`200 OK`):

  ```json
  [
    {
      "id": "clxql..._some_id_...",
      "title": "Understanding TypeScript",
      "slug": "understanding-typescript",
      "content": "## Why TypeScript?...",
      "category": "TypeScript",
      "status": "Published",
      "createdAt": "2024-06-25T12:00:00.000Z",
      "updatedAt": "2024-06-26T14:30:00.000Z"
    }
  ]
  ```

#### Create a New Article

- **Endpoint**: `POST /api/articles`
- **Description**: Creates a new article.
- **Request Body** (`application/json`):

  ```json
  {
    "title": "New Article Title",
    "slug": "new-article-title",
    "category": "General",
    "content": "# Hello World",
    "status": "Draft"
  }
  ```

- **Success Response** (`201 Created`): Returns the newly created article object.

#### Update an Article

- **Endpoint**: `PATCH /api/articles/:articleId`
- **Description**: Updates an existing article by its ID.
- **Request Body** (`application/json`):

  ```json
  {
    "title": "Updated Article Title",
    "status": "Published"
  }
  ```

- **Success Response** (`200 OK`): Returns the updated article object.

#### Delete an Article

- **Endpoint**: `DELETE /api/articles/:articleId`
- **Description**: Deletes an article by its ID.
- **Success Response** (`200 OK`):

  ```json
  {
    "success": true
  }
  ```
