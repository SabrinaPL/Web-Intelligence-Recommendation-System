from flask import Blueprint, request, jsonify
# from src.services.recommendation_service import RecommendationService

recommendation_blueprint = Blueprint("recommendations", __name__)
# service = RecommendationService()  # load CSV on startup

# @recommendation_blueprint.route("/similar-users")
# def similar_users():

# @recommendation_blueprint.route("/recommendations")
# def recommendations():
