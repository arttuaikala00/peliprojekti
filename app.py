import json
from pathlib import Path
from flask import Flask, render_template, jsonify, request

app = Flask(__name__)

tallennustiedosto = Path(__file__).resolve().parent / "tallennus.json"

@app.route("/")
def aloitussivu():
    return render_template("index.html")

if __name__ == '__main__':
    app.run(use_reloader=True, host='0.0.0.0', port=3000)