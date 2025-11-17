class SimilarityService:
    def __init__(self, movies_data, algorithm_service):
        self.ratings_by_user = movies_data[2]
        self.algorithm_service = algorithm_service

    def get_similar_users(self, user_id):
        user_ratings = self.ratings_by_user[user_id]
        similarities = {}

        for other_user_id, other_ratings in self.ratings_by_user.items():
            if other_user_id == user_id: # Skip comparing user with themselves
                continue
            
            shared_movies = set(user_ratings.keys()) & set(other_ratings.keys())
            
            if not shared_movies:
                continue # Skip if there are no shared movies (no use in calculating similarity score)
            
            target_user_ratings = []
            other_user_ratings = []
            
            for movie_id in sorted(shared_movies):
                target_user_ratings.append(user_ratings[movie_id])
                other_user_ratings.append(other_ratings[movie_id])
            
            similarity = self.algorithm_service.euclidean_distance(
                target_user_ratings, 
                other_user_ratings
            )
            
            similarities[other_user_id] = similarity

        return similarities