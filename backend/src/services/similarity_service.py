class SimilarityService:
    def __init__(self, movies_data, algorithm_service):
        self.movies_data = movies_data
        self.algorithm_service = algorithm_service

    def get_similar_users_by_username(self):
        print(self.movies_data)