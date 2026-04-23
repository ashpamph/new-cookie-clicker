from flask import Flask

app = Flask(__name__)
app.config["SECRET_KEY"] = "T-73V37"
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///cookieclicker.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

from app import routes
