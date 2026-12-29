# 🕵️ Dev Detective — GitHub Explorer

**Discover developers. Explore their code.**

Dev Detective is a web application that allows users to search for GitHub developers, explore their profiles and repositories, and compare two developers based on their total repository stars.

## 🚀 Features

- **GitHub Profile Search:** Search developers using their GitHub username.
- **Profile Details:** View profile picture, name, username, bio, account creation date and portfolio link.
- **Latest Repositories:** Explore the five most recently updated public repositories.
- **Repository Information:** View repository descriptions, programming languages and star counts.
- **GitHub Battle Mode:** Compare two developers based on their total public repository stars.
- **Winner Detection:** Automatically identifies the winner, runner-up or draw.
- **Responsive Design:** Works on desktop and mobile devices.
- **Error Handling:** Displays loading indicators and helpful error messages.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- GitHub REST API
- Fetch API
- Async/Await
- Promise.all()

## ⚙️ How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in your browser.
4. Enter a GitHub username and click Search.
5. Use Battle Mode to compare two developers.

## 🔗 API Integration

This project uses the official GitHub REST API to retrieve public user profiles and repository information.

API endpoints:

- User profiles: `https://api.github.com/users/{username}`
- User repositories: `https://api.github.com/users/{username}/repos`

No API key is required for basic public profile access. GitHub may apply rate limits to unauthenticated requests.

## 📁 Project Structure

```text
dev-detective/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🎯 Project Objective

The objective of this project is to demonstrate API integration, asynchronous JavaScript operations, dynamic DOM manipulation, error handling and responsive web development.

## 👨‍💻 Developed As

A web development and data integration project for Prodesk IT.