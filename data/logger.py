import sqlite3
import os

os.makedirs("data", exist_ok=True)

conn = sqlite3.connect("data/emotion.db")
c = conn.cursor()

c.execute("""
CREATE TABLE IF NOT EXISTS logs (
    timestamp REAL,
    emotion TEXT,
    confidence REAL,
    state TEXT
)
""")

conn.commit()


def log(data, state):
    if not data:
        return

    c.execute("INSERT INTO logs VALUES (?, ?, ?, ?)", (
        data["timestamp"],
        data["emotion"],
        data["confidence"],
        state
    ))

    conn.commit()
