from flask import Flask
from src.config.cors import configure_cors
from src.controllers.api.recommendation_controller import recommendation_blueprint
from src.utils.csv_reader import read_csv

app = Flask(__name__)
configure_cors(app)

# Routes
# app.register_blueprint(recommendation_blueprint, url_prefix="/api")

# Health check endpoint
@app.route("/health")
def health():
    return {"status": "ok"}, 200

# @app.route("/similar-users"):

# @app.route("/recommendations"):

if __name__ == "__main__":
    try:
        data = read_csv("src/data/movies_small/users.csv", "src/data/movies_small/movies.csv", "src/data/movies_small/ratings.csv")
        
        print(data)
        
    except Exception as e:
        print(f"Error: {e}")
        
    app.run(host="0.0.0.0", port=5000, debug=True)
    