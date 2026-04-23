from flask import render_template, redirect, url_for, flash, request
from app import app

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/shop")
def shop():
    return render_template("shop.html")