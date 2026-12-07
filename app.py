import json
from pathlib import Path
from flask import Flask, render_template, jsonify, request

app = Flask(__name__)

tallennustiedosto = Path(__file__).resolve().parent / "tallennus.json"

@app.route("/")
def aloitussivu():
    return render_template("index.html")

@app.route("/api/tallennus", methods=["POST"])
def tallenna_peli():
    tallennus = request.get_json()
    if tallennus is None:
        return jsonify({"virhe": "Tallennettavaa tietoa ei ole"}), 400

    try:
        with open(tallennustiedosto, "w", encoding="UTF-8") as tiedosto:
            json.dump(tallennus, tiedosto, ensure_ascii=False, indent=4)
        return jsonify({"viesti": "Peli tallennettu"})

    except IOError:
        return jsonify({"viesti": "Tallennus epäonnistui"}), 500

@app.route("/lataus", methods=["GET"])
def lataus():

    try:
        with open(tallennustiedosto, "r", encoding="UTF-8") as tiedosto:
            tallennus = json.load(tiedosto)

        return jsonify(tallennus)

    except FileNotFoundError:
        return jsonify({"virhe": "Tallennettua peliä ei löytynyt"}), 404

    except (IOError, json.JSONDecodeError):
        return jsonify({"virhe": "Tallennuksen lukeminen epäonnistui"}), 500

if __name__ == '__main__':
    app.run(use_reloader=True, host='0.0.0.0', port=3000)