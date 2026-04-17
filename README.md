#  AI-Assisted ARTICLES App

##  Overview

This is a simple full-stack application that allows users to create, manage, and publish articles with AI-assisted writing support.

The goal of this project was to build a minimal, functional product within a short time while integrating an AI feature into the writing workflow.

---

## Features

### Article Management

* Create new articles
* Edit existing articles
* Delete articles
* View all articles

###  Publishing

* Publish / Unpublish articles
* View only published articles

###  AI Assistance

* Improve article content using AI
* Enhances clarity and readability of text

---

##  Tech Stack

* **Backend:** Django, Django REST Framework
* **Frontend:** React (Create React App)
* **Database:** PostgreSQL (or SQLite for local development)
* **AI Integration:** Groq API (LLM)

---

##  Project Structure

```
CREATORPROJECT/
│
├── BACKEND/
│   └── kb_backend/
│       └── articles/
│
├── FRONTEND/
│   └── kb_frontend/
│
└── README.md
```

---

## Setup Instructions

### 🔹 1. Clone the Repository

```bash
git clone <your-repo-url>
cd CREATORPROJECT
```

---

### 🔹 2. Backend Setup

```bash
cd BACKEND/kb_backend
python -m venv venv
venv\Scripts\activate
pip install django djangorestframework requests psycopg2
python manage.py migrate
python manage.py runserver
```

Backend will run at:
http://127.0.0.1:8000/

---

### 🔹 3. Frontend Setup

Open a new terminal:

```bash
cd FRONTEND/kb_frontend
npm install
npm start
```

Frontend will run at:
http://localhost:3000/

---

##  API Configuration

Add your Groq API key in:

`BACKEND/kb_backend/articles/views.py`

```python
GROQ_API_KEY = "your_api_key_here"

---

##  AI Feature Details

The application includes a simple AI-assisted feature that improves user-written content.

* Uses Groq API with a lightweight LLM
* Prompt is designed to return only the improved version of the text
* Integrated directly into the article editor

---



###  What was implemented

* Full CRUD operations for articles
* Publish / unpublish functionality
* Separation of all articles and published articles
* AI-assisted content improvement




## Conclusion

This project demonstrates a simple yet functional knowledge base system with AI-assisted writing, focusing on usability, clean API design, and efficient implementation within a limited timeframe.

---
