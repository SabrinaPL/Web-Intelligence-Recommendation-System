class RecommendationService:
    def __init__(self, movies_data, algorithm_service):
        self.ratings_by_user = movies_data[2]
        self.algorithm_service = algorithm_service
        
    def get_recommendations_for_user(self, user_id):
        user_ratings = self.ratings_by_user[user_id]

        # TODO: iterate and compare user_ratings with ratings of other users, skipping the ratings with user_id
        for other_user_id, other_ratings in self.ratings_by_user.items():
            if other_user_id == user_id:
                continue
            
            shared_movies = set(user_ratings.keys()) & set(other_ratings.keys())
            
            if not shared_movies:
                continue
            
            for movie_id in shared_movies:
                rating1 = user_ratings[movie_id]
                print('rating 1:')
                print(rating1)
                rating2 = other_ratings[movie_id]
                print('rating 2')
                print(rating2)
            
            # self.algorithm_service.euclidean_distance(user_ratings, other_ratings)