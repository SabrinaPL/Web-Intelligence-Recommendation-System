from flask import request, jsonify

class RecommendationController:
    def __init__(self, recommendation_service, similarity_service):
        self.recommendation_service = recommendation_service
        self.similarity_service = similarity_service

    def get_recommendations_for_user(self):
        try:
            # Read query params
            user_id = request.args.get("user_id")
            algorithm = request.args.get("algorithm", None)
    
            # Validate required params
            if user_id is None:
                return jsonify({"error": "Query parameter 'user_id' is required"}), 400
            
            user_id = int(user_id)

            similar_users = self.similarity_service.get_similar_users(
                user_id,
                algorithm
            )
            
            movie_recommendations = self.recommendation_service.get_recommendations_for_user(user_id, similar_users)
            
            # return jsonify(result), 200
        
        except Exception as e:
            return jsonify({"error": str(e)}), 500