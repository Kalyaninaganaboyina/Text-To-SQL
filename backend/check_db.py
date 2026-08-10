import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), "students.db")

print("Database:", DB_PATH)

conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = cursor.fetchall()

print("Tables:", tables)

if ('students',) in tables:
    cursor.execute("SELECT COUNT(*) FROM students")
    print("Rows:", cursor.fetchone()[0])
else:
    print("students table NOT FOUND!")

conn.close()