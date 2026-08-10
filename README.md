# 🤖 Text-to-SQL AI

> **Ask questions in natural language. Get database answers instantly.**

A full-stack AI-powered **Text-to-SQL application** that converts natural-language questions into SQL queries using an LLM, validates the generated SQL for safety, executes it against a SQLite database, and presents the results through a modern React dashboard.

---

## 📌 Overview

Traditional database systems require users to understand SQL before retrieving information. This project provides a natural-language interface over structured student data.

For example, instead of writing:

```sql
SELECT AVG(GPA)
FROM students
WHERE major = 'Computer Science';
```

a user can simply ask:

> **"What is the average GPA of Computer Science students?"**

The application automatically follows:

**Natural Language → LLM → SQL → Validation → Database → Results**

---

## ✨ Key Features

- 🧠 Natural-language to SQL generation
- 🤖 LLM-powered query generation
- 🔐 SQL query validation and safety checks
- 🗄️ SQLite database integration
- ⚡ FastAPI REST backend
- ⚛️ React + Vite frontend
- 🔄 Frontend–backend API communication using Axios
- 📊 Modern and responsive result dashboard
- 📝 Generated SQL visibility
- 📚 Swagger/OpenAPI API documentation
- 📁 CSV-to-SQLite dataset ingestion with Pandas
- 🛡️ Protection against destructive SQL operations
- 🔑 Environment-based API key management

---

## 🏗️ System Architecture

```text
                         ┌──────────────────────┐
                         │        USER          │
                         │ Natural Language     │
                         │      Question        │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    React Frontend    │
                         │   Dashboard / UI     │
                         └──────────┬───────────┘
                                    │
                              HTTP / JSON
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    FastAPI Backend   │
                         │       main.py        │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │     Query Engine     │
                         │   query_engine.py    │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │      LLM Service     │
                         │   Groq + Llama 3.3   │
                         └──────────┬───────────┘
                                    │
                              Generated SQL
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    SQL Validator     │
                         │     Safety Layer     │
                         └──────────┬───────────┘
                                    │
                               Valid SQL
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    SQLite Database   │
                         │       students       │
                         └──────────┬───────────┘
                                    │
                                  Results
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    React Dashboard   │
                         │ Results + SQL Output │
                         └──────────────────────┘
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| API Communication | Axios |
| Backend | Python, FastAPI, Uvicorn |
| AI / LLM | Groq API, Llama 3.3 70B Versatile |
| LLM Framework | LangChain |
| Database | SQLite |
| Data Processing | Pandas |
| API Documentation | Swagger / OpenAPI |
| Version Control | Git, GitHub |

---

## 📂 Project Structure

```text
Text-To-SQL/
│
├── backend/
│   ├── __init__.py
│   ├── config.py
│   ├── database.py
│   ├── ingest.py
│   ├── llm_service.py
│   ├── main.py
│   ├── prompt_template.py
│   ├── query_engine.py
│   └── sql_validator.py
│
├── data/
│   └── students_performance_habits.csv
│
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
├── README.md
├── inspect_dataset.py
└── requirements.txt
```

> **Note:** `venv/`, `node_modules/`, `.env`, and the local SQLite database are intentionally excluded from version control.

---

# 🔄 Application Workflow

```text
1. User enters a question
              ↓
2. React sends POST request to FastAPI
              ↓
3. Backend receives the question
              ↓
4. Query Engine calls the LLM
              ↓
5. LLM generates SQL
              ↓
6. SQL Validator checks the query
              ↓
7. Valid SQL is executed against SQLite
              ↓
8. Database returns rows
              ↓
9. Backend formats the result as JSON
              ↓
10. React displays SQL + results
```

---

# 🧠 AI / LLM Layer

The LLM receives the user's natural-language question together with instructions describing the database schema and expected SQL behavior.

### Example

**Input:**

```text
Show female students with GPA above 3.5
```

**Generated SQL:**

```sql
SELECT *
FROM students
WHERE gender = 'female'
AND GPA > 3.5;
```

The generated query is **not executed immediately**. It first passes through the SQL validation layer.

---

# 🔐 SQL Validation & Safety

Because SQL is generated by an LLM, the application includes a validation layer before execution.

Potentially destructive operations are blocked:

```text
DROP
DELETE
UPDATE
INSERT
ALTER
TRUNCATE
RENAME
CREATE
```

Allowed operations are focused on read-only analytical queries:

```text
SELECT
COUNT
AVG
MIN
MAX
SUM
GROUP BY
ORDER BY
LIMIT
```

### Validation Flow

```text
Generated SQL
      │
      ▼
┌─────────────────┐
│ SQL Validator   │
└────────┬────────┘
         │
     ┌───┴────┐
     │        │
   Valid    Invalid
     │        │
     ▼        ▼
 Execute    Reject
     │
     ▼
 Database
```

This provides an additional protection layer between the LLM and the database.

---

# 🗄️ Dataset

The project uses a student performance and study-habits dataset.

Representative fields include:

- `student_id`
- `age`
- `gender`
- `country`
- `major`
- `university_year`
- `GPA`
- `study_hours_per_day`
- `class_attendance_percent`
- `sleep_hours`
- `screen_time_hours`
- `social_media_hours`
- `gaming_hours`
- `exercise_hours_per_week`
- `part_time_job`
- `internet_quality`
- `AI_tool_usage_hours`
- `favorite_AI_tool`
- `exam_preparation_days`
- `final_exam_score`
- `assignment_score`

The CSV dataset is loaded into a SQLite table named:

```text
students
```

### Data Ingestion

```text
CSV
 │
 ▼
Pandas DataFrame
 │
 ▼
SQLite
 │
 ▼
students table
```

---

# 🧩 Backend Components

### `main.py`

The FastAPI entry point.

Responsibilities:

- Create the FastAPI application
- Define API endpoints
- Receive user questions
- Return structured JSON responses

### `query_engine.py`

The central controller of the Text-to-SQL pipeline.

Responsibilities:

1. Generate SQL
2. Validate SQL
3. Connect to the database
4. Execute the query
5. Fetch results
6. Convert database rows into JSON-compatible objects

### `llm_service.py`

Handles communication with the LLM.

Responsibilities:

- Initialize the LLM
- Send the configured prompt
- Pass the user's question
- Receive generated SQL
- Return SQL to the query engine

### `prompt_template.py`

Stores the Text-to-SQL instructions separately from application logic.

This improves maintainability, reusability, prompt management, and code organization.

### `sql_validator.py`

Provides SQL safety validation before database execution.

### `database.py`

Manages SQLite database connections and database-path handling.

### `ingest.py`

Loads the CSV dataset into SQLite using Pandas.

---

# 🌐 API

## `POST /ask`

Accepts a natural-language question.

### Request

```json
{
  "question": "How many Engineering students are there?"
}
```

### Response

```json
{
  "success": true,
  "sql": "SELECT COUNT(*) FROM students WHERE major = 'Engineering';",
  "data": [
    {
      "COUNT(*)": 992
    }
  ]
}
```

### API Documentation

When the backend is running:

```text
http://127.0.0.1:8000/docs
```

---

# 💻 Frontend

The frontend is built with **React + Vite**.

The dashboard provides:

- Natural-language question input
- Query submission
- Loading state
- Generated SQL display
- Query result display
- Error handling
- Responsive user interface

### Frontend Flow

```text
User Question
      ↓
React Component
      ↓
Axios POST /ask
      ↓
FastAPI
      ↓
JSON Response
      ↓
React State
      ↓
Dashboard
```

---

# 🚀 Getting Started

## Prerequisites

- Python 3.10+
- Node.js
- npm
- Git

## 1. Clone the Repository

```bash
git clone https://github.com/Kalyaninaganaboyina/Text-To-SQL.git
cd Text-To-SQL
```

## 2. Create a Python Virtual Environment

```powershell
python -m venv venv
venv\Scripts\activate
```

## 3. Install Backend Dependencies

```powershell
pip install -r requirements.txt
```

## 4. Configure the LLM API Key

Create a `.env` file and add:

```env
GROQ_API_KEY=your_groq_api_key
```

> Never commit `.env` or expose API keys publicly.

## 5. Prepare the Database

Run the project's ingestion script:

```powershell
python backend/ingest.py
```

This prepares the `students` table.

## 6. Start the Backend

```powershell
uvicorn backend.main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

Swagger:

```text
http://127.0.0.1:8000/docs
```

## 7. Start the Frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# 🧪 Example Queries

```text
Show students with GPA above 3.8
```

```text
How many Engineering students are there?
```

```text
What is the average GPA of Computer Science students?
```

```text
Show female students with GPA greater than 3.5
```

```text
Show students from India
```

```text
Give me the top 10 students by GPA
```

---

# 📸 Screenshots

Add screenshots of the working dashboard here:

```text
docs/
└── images/
    ├── dashboard.png
    ├── query-results.png
    └── swagger.png
```

Then reference them with:

```markdown
![Text-to-SQL Dashboard](docs/images/dashboard.png)
```

---

# 🔮 Future Enhancements

- 📊 Automatic charts and visualizations
- 🔐 Authentication and authorization
- 👥 Role-based access control
- 🕒 Query history
- 📥 CSV / Excel result export
- 🐘 PostgreSQL support
- ☁️ Cloud deployment
- 🧠 More advanced schema-aware prompting
- 🔎 AST-based SQL validation
- 📈 Advanced analytics
- 💬 Conversational multi-turn queries
- 📚 RAG-based schema/document retrieval

---

# 🎯 Learning Outcomes

This project provided hands-on experience with:

- Full-stack application development
- REST API development
- FastAPI
- React
- SQLite
- Pandas
- SQL
- LLM integration
- Prompt engineering
- Natural-language-to-SQL systems
- SQL validation
- API integration
- Error handling
- Git and GitHub
- Frontend–backend architecture

---

# 👩‍💻 Author

## Kalyani Naganaboyina

**B.Tech — Artificial Intelligence & Machine Learning**

### Areas of Interest

- Artificial Intelligence
- Machine Learning
- Generative AI
- Large Language Models
- AI Applications
- Full-Stack AI Development

---

# ⭐ Project Highlights

```text
Natural Language
       ↓
      LLM
       ↓
 SQL Generation
       ↓
SQL Safety Validation
       ↓
    SQLite
       ↓
 Query Results
       ↓
 React Dashboard
```

> **Text-to-SQL AI bridges the gap between natural language and structured database querying.**

---

## 📜 License

This project is intended for educational, portfolio, and demonstration purposes.

---

## 🔗 Repository

https://github.com/Kalyaninaganaboyina/Text-To-SQL
