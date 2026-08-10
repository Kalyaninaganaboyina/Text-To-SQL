from backend.database import get_connection
from backend.llm_service import generate_sql
from backend.sql_validator import validate_sql


def process_query(user_question: str):
    """
    Complete Text-to-SQL Pipeline
    """

    # Step 1: Generate SQL
    sql_query = generate_sql(user_question)

    # Step 2: Validate SQL
    is_valid, message = validate_sql(sql_query)

    if not is_valid:
        return {
            "success": False,
            "error": message
        }

    # Step 3: Connect Database
    conn = get_connection()

    try:
        cursor = conn.cursor()

        # Step 4: Execute SQL
        cursor.execute(sql_query)

        # Step 5: Fetch Results
        rows = cursor.fetchall()

        # Step 6: Column Names
        columns = [desc[0] for desc in cursor.description]

        result = []

        for row in rows:
            result.append(dict(zip(columns, row)))

        return {
            "success": True,
            "sql": sql_query,
            "data": result
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }

    finally:
        conn.close()