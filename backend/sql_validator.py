def validate_sql(query):
    """
    Validate the SQL query for syntax errors and basic structure.
    
    Parameters:
    query (str): The SQL query to validate.
    
    Returns:
    bool: True if the query is valid, False otherwise.
    str: Error message if the query is invalid, None otherwise.
    """
    try:
        BLOCKED = [
    "drop",
    "delete",
    "update",
    "insert",
    "alter",
    "truncate",
    "rename",
    "create"
         ]

        for word in BLOCKED:
              if word in query.lower():
                  return False      
        Aowed_SQL=[
             "select",
             "count",
             "avg",
             "min",
             "max",
             "sum",
             "group by",
             "order by",
             "limit"
        ]
         
        if not query.strip().lower().startswith(("select", "with")):
            return False ,"Only SELECT queries are allowed."
              
        return True, None
    except Exception as e:
        return False, None