from flask import Flask, render_template, jsonify
import json

app = Flask(__name__)

#===============
#ROTA PRINIPAL
#==============

@app.route("/")
def home():
    return render_template("index.html")

#=================
#ROTA DOS PRODUTOS
#=================

@app.route("/api/produtos")
def produtos():

    with open("data/produtos.json", "r", encoding="utf-8") as arquivo:
        lista_produtos =json.load(arquivo)

        return jsonify(lista_produtos)
    
    #==================
    #INICIAR SERVIDOR
    #==================

    if __name__ == "__main__":
        app.run(debug=True)