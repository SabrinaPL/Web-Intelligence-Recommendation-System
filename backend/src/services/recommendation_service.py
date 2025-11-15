class RecommendationService:
    def __init__(self, movies_data, algorithm_service):
        self.movies_data = movies_data
        self.algorithm_service = algorithm_service
        
    def get_recommendations_for_user(self, username):
        print(self.movies_data[username])