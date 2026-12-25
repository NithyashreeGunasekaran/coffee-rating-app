from flask import Flask, render_template, jsonify
import sqlite3
import os

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE = os.path.join(BASE_DIR, "coffee.db")


def get_db():
    conn = sqlite3.connect(DATABASE, timeout=10)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            votes INTEGER NOT NULL DEFAULT 0
        )
    """)

    count = conn.execute(
        "SELECT COUNT(*) FROM items"
    ).fetchone()[0]

    if count == 0:
        coffees = [
            "Cappuccino",
            "Espresso",
            "Caramel Latte",
            "Iced Mocha",
            "Cold Brew",
            "Vanilla Latte"
        ]

        conn.executemany(
            "INSERT INTO items (name, votes) VALUES (?, 0)",
            [(coffee,) for coffee in coffees]
        )

    conn.commit()
    conn.close()


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/items", methods=["GET"])
def get_items():
    conn = get_db()

    items = conn.execute("""
        SELECT id, name, votes
        FROM items
        ORDER BY votes DESC, id ASC
    """).fetchall()

    conn.close()

    return jsonify([dict(item) for item in items])


@app.route("/items/<int:item_id>/vote", methods=["POST"])
def vote(item_id):
    conn = get_db()

    cursor = conn.execute("""
        UPDATE items
        SET votes = votes + 1
        WHERE id = ?
    """, (item_id,))

    if cursor.rowcount == 0:
        conn.close()
        return jsonify({"error": "Coffee not found"}), 404

    conn.commit()

    item = conn.execute("""
        SELECT id, name, votes
        FROM items
        WHERE id = ?
    """, (item_id,)).fetchone()

    conn.close()

    return jsonify({
        "message": "Vote added successfully",
        "item": dict(item)
    })


init_db()

if __name__ == "__main__":
    app.run(debug=True, port=5000)