import mysql.connector

def get_conn():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="123456",
        database="institucion_educativa",
        port=3306,
        charset="utf8mb4",
        use_unicode=True
    )
