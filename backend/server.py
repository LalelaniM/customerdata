from flask import Flask, request, jsonify, send_file, send_from_directory
from flask_cors import CORS
from openpyxl import load_workbook
from datetime import datetime

app = Flask(__name__, static_folder="../frontend")
CORS(app)

EXCEL_FILE = "../data/customer_information.xlsx"


@app.route("/")
def home():
    return send_from_directory(app.static_folder, "index.html")


@app.route("/<path:path>")
def static_files(path):
    return send_from_directory(app.static_folder, path)


@app.route("/submit", methods=["POST"])
def submit():

    try:

        data = request.json

        wb = load_workbook(EXCEL_FILE)
        ws = wb.active

        row = [
            datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            data["race"],
            data["gender"],
            data["location"],
            data["age"],
            data["customerType"],
            data["salesperson"]
        ]

        ws.append(row)

        wb.save(EXCEL_FILE)

        return jsonify({
            "success": True,
            "row": row
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        })


@app.route("/download")
def download():
    return send_file(EXCEL_FILE, as_attachment=True)


if __name__ == "__main__":
    app.run(debug=True)