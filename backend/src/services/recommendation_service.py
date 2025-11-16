class RecommendationService:
    def __init__(self, movies_data, algorithm_service):
        self.movies_data = movies_data
        self.algorithm_service = algorithm_service
        
    def get_recommendations_for_user(self, user_id):
        # TODO: add logic here to check which movies both target and comparison users have rated, then iterate and make use of the algorithm service for the calculation
        
        self.algorithm_service.euclidean_distance(user_id, self.movies_data)