# ☕ Brew Battle — Coffee Rating Application

\<p align="center">   \<strong>Six coffees. One crown. Vote for your favourite brew!\</strong> \</p>

---

## 🌟 About the Project

Brew Battle is an interactive full-stack coffee voting application where users can vote for their favourite coffee and see the updated vote count.

Every vote is stored in an SQLite database using a Flask backend.

## ✨ Features

- ☕ Six coffee contenders
- 🗳️ Interactive voting system
- 📊 Dynamic vote count
- 👑 Leading coffee display
- 💾 SQLite database storage
- 🎨 Attractive and responsive user interface
- ⚡ Automatic vote count updates

## 🛠️ Technologies Used

| Technology | Purpose              |
| ---------- | -------------------- |
| HTML       | Website structure    |
| CSS        | Styling and design   |
| JavaScript | Frontend interaction |
| Python     | Backend programming  |
| Flask      | REST API             |
| SQLite     | Database             |
| GitHub     | Version control      |

## 📁 Project Structure

```text
coffee_rating_app/
├── app.py
├── templates/
│   └── index.html
├── static/
├── requirements.txt
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/NithyashreeGunasekaran/coffee-rating-app.git
```

### 2. Navigate to the project folder

```bash
cd coffee-rating-app
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the application

```bash
python app.py
```

### 5. Open in your browser

```text
http://127.0.0.1:5000
```

## 🔗 API Endpoints

| Method | Endpoint           | Description              |
| ------ | ------------------ | ------------------------ |
| GET    | `/items`           | Retrieve coffee items    |
| POST   | `/items/<id>/vote` | Add one vote to a coffee |

## 🗄️ Database

The SQLite database contains the following fields:

- `id` — Unique coffee ID
- `name` — Coffee name
- `votes` — Total number of votes

## 🚀 Future Enhancements

- Live leaderboard
- Coffee images
- Dark and light themes
- Animated voting effects
- User authentication
- Cloud deployment

## 👩‍💻 Developer

**Nithyashree Gunasekaran**

GitHub: [NithyashreeGunasekaran](https://github.com/NithyashreeGunasekaran)

---

\<p align="center">
&#x20; Made with ☕ and ❤️
\</p>
