# Copyright 2022 <Votre nom et code permanent>
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

import random
from flask import Flask
from flask import render_template
from flask import g
from .database import Database
from flask import request

app = Flask(__name__, static_url_path="", static_folder="static")


def get_db():
    db = getattr(g, '_database', None)
    if db is None:
        g._database = Database()
    return g._database


@app.teardown_appcontext
def close_connection(exception):
    db = getattr(g, '_database', None)
    if db is not None:
        db.disconnect()


@app.route('/')
def index():
    animals = get_db()
    liste = animals.get_animaux()
    random.shuffle(liste)
    listeAnimaux = liste[:5]
    return render_template('index.html', animal=listeAnimaux)

@app.route('/mise_adoption')
def mise_adoption():
    return render_template('mise_adoption.html')
                

@app.route('/submit', methods=["POST"])
def submit():

    nom = request.form["nom"]
    espece = request.form["espece"]
    race = request.form["race"]
    age = request.form["age"]
    description = request.form["description"]
    email = request.form["email"]
    adresse = request.form["adresse"]
    ville = request.form["ville"]
    cp = request.form["cp"]

    db = get_db()
    lastId = db.add_animal(nom, espece, race, age, description, email, adresse, ville, cp)

    return page_animaux(lastId)


@app.route('/page_animaux/<animal_id>')
def page_animaux(animal_id):
    db = get_db()
    animal = db.get_animal(animal_id)
    return render_template('page_animaux.html', animal=animal)


@app.route('/liste_animaux')
def liste_animaux():
    animals = get_db()
    listeAnimaux = animals.get_animaux()
    return render_template('liste_animaux.html', animals=listeAnimaux)   


@app.route('/liste_trier/<animal_espece>')
def liste_trier(animal_espece):
    animals = get_db()
    listeAnimaux = animals.get_animaux()
    liste_animaux = []
    print(listeAnimaux)
    for animal in listeAnimaux:
      if (animal["espece"].lower() == animal_espece.lower()):
        liste_animaux.append(animal)
    return render_template('liste_animaux.html', animals=liste_animaux)   


@app.errorhandler(404)
def page_not_found(e):
    return render_template('404.html'), 404
