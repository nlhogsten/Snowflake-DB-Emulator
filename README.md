# Snowflake Database Emulator ❄️

Welcome! This project is a simplified demonstration of how we can "emulate" (copy the behavior of) a powerful cloud database called **Snowflake** using simple, free tools on our own computer.

---

## 📚 Core Concepts for Beginners

If you are new to web development or data science, here is what is happening under the hood:

### 1. What is Snowflake?
Snowflake is a "Cloud Data Warehouse." Imagine a massive, super-fast library in the sky that stores billions of records. Companies use it to analyze data. However, Snowflake only exists in the cloud—you can't "install" it on your laptop. 

### 2. What is Docker?
Think of Docker as a **shipping container** for software. Instead of worrying about whether your laptop has the right version of a database installed, Docker lets us download a "container" that has everything already set up and ready to go.

### 3. What is Express?
Express is a "Web Server" framework for Node.js. Think of it like a **restaurant waiter**. When you (the customer) send a request to a specific URL, the waiter (Express) goes to the kitchen (the Database), gets your data, and brings it back to you.

### 4. What is PostgreSQL?
Since we can't run Snowflake locally, we use a different database called **PostgreSQL**. It is very similar to Snowflake but can run easily on any computer. 

---

## 🛠️ How it Works (The "Magic")

The biggest challenge with using PostgreSQL to mimic Snowflake is that they speak slightly different "languages" (dialects) of SQL.

- **Snowflake** uses `?` when it wants to fill in a blank (e.g., `SELECT * FROM users WHERE id = ?`).
- **Postgres** uses `$1, $2, $3` (e.g., `SELECT * FROM users WHERE id = $1`).

Inside `src/connector.ts`, we wrote a "Translator" that automatically finds every `?` and changes it to the `$n` version that Postgres understands. This lets us write code for Snowflake but run it on our local machine!

---

## 🚀 How to Run the Project

Follow these steps in order:

### 1. Start the Containers (The Infrastructure)
First, we need to start the "shipping containers" that hold our database.
```bash
npm run db:up
```
*This starts a Postgres database and a visual tool called Adminer.*

### 2. Install the Project Parts
Open a terminal in this folder and run:
```bash
npm install
```
*This downloads all the "ingredients" (libraries) our Express server needs to run.*

### 3. Start the Server
Now, start the "Waiter" (Express):
```bash
npm run dev
```

---

## 🔍 Exploring the System

Once everything is running, you have two cool tools to check out:

### 1. The Database UI (Adminer)
Go to **[http://localhost:8085](http://localhost:8085)** in your browser.
- **System**: PostgreSQL
- **Server**: snowflake-mock
- **Username**: snowflake_user
- **Password**: snowflake_password
- **Database**: snowflake_db

*Here you can see the `orders` table and even add your own data!*

### 2. The API (Express)
You can visit **[http://localhost:3000/orders](http://localhost:3000/orders)** to see the data being pulled directly from the database and served as JSON.

---

## 📂 Project Breakdown

- `docker-compose.yml`: The instructions for Docker on how to build our database.
- `init.sql`: A "seed" script that creates our tables and adds some sample data automatically.
- `src/connector.ts`: The "Translator" that makes Postgres act like Snowflake.
- `src/server.ts`: The API that serves the data to your browser.
