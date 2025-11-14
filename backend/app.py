from flask import Flask
from src.config.cors import configure_cors
from src.controllers.api.recommendation_controller import recommendation_blueprint

app = Flask(__name__)
configure_cors(app)

# Routes
app.register_blueprint(recommendation_blueprint, url_prefix="/api")

# Health check endpoint
@app.route("/health")
def health():
    return {"status": "ok"}, 200

# @app.route("/similar-users"):

# @app.route("/recommendations"):

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)