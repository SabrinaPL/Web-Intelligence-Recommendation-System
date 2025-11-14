from flask import Flask
from src.config.cors import configure_cors
from src.controllers.api.recommendation_controller import recommendation_blueprint
from src.utils.csv_reader import read_csv
from src.routes.api.v1.health import health_blueprint

app = Flask(__name__)
configure_cors(app)

# Register routes
# app.register_blueprint(recommendation_blueprint, url_prefix="/api")
# app.register_blueprint()
app.register_blueprint(health_blueprint, url_prefix="/api")

# @app.route("/similar-users"):

# @app.route("/recommendations"):

# Load the movies data
try:
    movie_data_large = read_csv("src/data/movies_large/users.csv", "src/data/movies_large/movies.csv", "src/data/movies_large/ratings.csv")
                
except Exception as e:
    print(f"Error loading CSV files: {e}")     

if __name__ == "__main__": 
    app.run(host="0.0.0.0", port=5000, debug=True)
    