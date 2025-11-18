class RecommendationService:
    def __init__(self, movies_data, algorithm_service):
        self.movies = movies_data[1]
        self.movies_by_user = movies_data[2]
        self.algorithm_service = algorithm_service
        
    def get_recommendations_for_user(self, user_id, similar_users): 
        similar_users_filtered = [user for user in similar_users if user['similarity'] > 0]
        user_seen_movies = self.movies_by_user[user_id]
        
        weighted_scores = {}
        
        for similar_user in similar_users_filtered:
            similar_user_id = similar_user['user_id']
            similarity = similar_user['similarity']
            
            for movie_id, rating in self.movies_by_user[similar_user_id].items():
                if movie_id in user_seen_movies:
                    continue # Skip movies that target use has already seen
                
                score = rating * similarity
                
                if movie_id not in weighted_scores:
                    weighted_scores[movie_id] = 0
                    
                weighted_scores[movie_id] = round(
                    weighted_scores.get(movie_id, 0) + score, 4
                )
                
        sorted_weighted_scores = sorted(weighted_scores.items(), key=lambda x: x[1], reverse=True) # Here I sort the weighted scores in descending order
        
        result = [
            {
                "movie_id": movie_id,
                "movie_title": self.movies[movie_id],
                "weighted score": score
            }
            for movie_id, score in sorted_weighted_scores
        ]
        
        return result