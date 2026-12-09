---
name: text-to-sql
description: Convert natural language questions into validated SQL queries using Groq LLM and LangChain, then run safely on SQLite. Use when user asks data questions in English without writing SQL.
---

# Text-to-SQL Skill by Kalyani

## Logic Flow
1. User question -> prompt_template.py tho prompt ready chey
2. llm_service.py Groq LLM tho SQL generate chey
3. sql_validator.py tho safety check chey - only SELECT allowed
4. query_engine.py tho SQLite lo run chey
5. Result ni return chey

## Files in this skill
- main.py: FastAPI app
- llm_service.py: Groq LLM call
- query_engine.py: SQL execution
- sql_validator.py: Safety validation
- prompt_template.py: Prompt template
- database.py: SQLite connection

## Safety Rules
- Allow only SELECT
- Block INSERT, UPDATE, DELETE, DROP
- Read-only mode

## Example
Question: "Show top 5 students by marks"
SQL: SELECT name, marks FROM students ORDER BY marks DESC LIMIT 5