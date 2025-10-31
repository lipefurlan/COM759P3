from config import Config
from flask import Flask
from flask_pymongo import PyMongo
from flask_cors import CORS, cross_origin
from pymongo import ASCENDING

app = Flask(__name__)
app.config.from_object(Config)

CORS(app, resources={r'/*': {'origins': '*'}})

mongodb_client = PyMongo(app, uri="mongodb+srv://user:pass@cluster0.2hoki.mongodb.net/Trabalho_final?retryWrites=true&w=majority&appName=Cluster0")
db = mongodb_client.db

db.usuario.create_index([('username', ASCENDING)], unique=True)
db.midias.create_index([('user_id', ASCENDING)])

from app import routes
