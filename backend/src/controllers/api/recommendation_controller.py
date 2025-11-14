from flask import Blueprint, request, jsonify
# from src.services.recommendation_service import RecommendationService

recommendation_blueprint = Blueprint("recommendations", __name__)
# service = RecommendationService()

# @recommendation_blueprint.route("/recommendations")
# def recommendations():
