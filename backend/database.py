import sqlite3
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(BASE_DIR, "students.db")

print("Database Path:", DB_PATH)

def get_connection():
    return sqlite3.connect(DB_PATH)