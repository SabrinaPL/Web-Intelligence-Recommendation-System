from flask import request, jsonify

class RecommendationController:
    def __init__(self, recommendation_service):
        self.recommendation_service = recommendation_service

    def get_recommendations_for_user(self):
        try:
            # Read query params
            username = request.args.get("name")

            # Validate required params
            if not username:
                return jsonify({"error": "Query parameter 'name' is required"}), 400

            result = self.recommendation_service.get_recommendations_for_user(
                username
                # TODO: add param to choose algorithm?
            )
            
            print(result)

            return jsonify(result), 200
        
        except Exception as e:
            return jsonify({"error": str(e)}), 500