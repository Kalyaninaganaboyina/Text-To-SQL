import  database
import os 
import pandas as pd
os.chdir("c:\\python\\archive\\text-to-sql-app")
data="data\\students_performance_habits.csv"
if os.path.exists(data):
    print("file exists")
    df=pd.read_csv(data)
    conn=database.get_connection()
    df.to_sql("students",conn,if_exists="replace",index=False)
    cursor=conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM students")
    result=cursor.fetchone()
    print(f"total rows: {result[0]}")
    print(f"total columns: {df.shape[1]}")
    print(df.columns.tolist())
    conn.close()
else:
       print("file does not exists")

