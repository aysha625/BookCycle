# How to Host BookCycle on Render

This guide will help you deploy your website for free using **Render**.

## Prerequisites
1.  Push your code to **GitHub** (you need a GitHub account).

## Step 1: Push to GitHub
If you haven't already:
1.  Create a new repository on GitHub.
2.  Run these commands in your VS Code terminal:
    ```bash
    git init
    git add .
    git commit -m "Ready for deployment"
    git branch -M main
    git remote add origin <YOUR_GITHUB_REPO_URL>
    git push -u origin main
    ```

## Step 2: Deploy on Render
1.  Go to [dashboard.render.com](https://dashboard.render.com) and sign up with GitHub.
2.  Click **"New +"** and select **"Web Service"**.
3.  Connect your GitHub repository.
4.  Configure the settings:
    *   **Name**: `bookcycle-app` (or similar)
    *   **Region**: Choose closest to you (e.g., Singapore/Ohio)
    *   **Branch**: `main`
    *   **Root Directory**: `.` (leave empty)
    *   **Runtime**: `Node`
    *   **Build Command**: `npm install && npm run build`
        *   *(This installs dependencies and builds the React app)*
    *   **Start Command**: `npm start`
        *   *(This runs `node server.js` which serves both API and Client through one port)*
5.  Click **"Create Web Service"**.

## Step 3: Wait & Visit
*   Render will take a few minutes to build.
*   Once done, you will see a URL like `https://bookcycle-app.onrender.com`.
*   Click it to see your live website!

## ⚠️ Important Note About Data
Since we are using a simple file (`books.json`) instead of a database server:
*   **Your data is ephemeral.** 
*   Every time you deploy a new change or the server restarts (which happens often on free tiers), the `books.json` file will reset to its original state.
*   Any new books you add or "buy" will disappear after a restart.
*   **Solution**: To keep data permanently, we would need to switch to **MongoDB Atlas** (a cloud database).
