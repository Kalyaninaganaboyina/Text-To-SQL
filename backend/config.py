# backend/config.py

import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Groq API Key
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

# Groq Model
MODEL_NAME = os.getenv("MODEL_NAME")

# Database Path
DATABASE_NAME = "students.db"