from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage

from backend.config import GROQ_API_KEY, MODEL_NAME
from backend.prompt_template import PROMPT_TEMPLATE


# Initialize Groq model
llm = ChatGroq(
    model=MODEL_NAME,
    groq_api_key=GROQ_API_KEY,
    temperature=0
)


def generate_sql(user_question: str) -> str:
    """
    Converts a natural language question into an SQL query using Gemini.
    """

    prompt = PROMPT_TEMPLATE.format(
        question=user_question
    )

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    sql_query = response.content.strip()
    sql_query = sql_query.replace("```sql", "").replace("```", "").strip()
    sql_query=sql_query.replace("```","")
    sql_query=sql_query.strip()

    return sql_query