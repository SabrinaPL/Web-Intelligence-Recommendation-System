class RecommendationService:
    def __init__(self, movies_data, algorithm_service):
        self.movies_by_user = movies_data[2]
        self.algorithm_service = algorithm_service
        
    def get_recommendations_for_user(self, user_id, similar_users): 
        # TODO: remove users with similarity score of 0 or less
        print(similar_users)
        similar_users_filtered = [user for user in similar_users if user['similarity'] > 0]
        print('filtered similar users:')
        print(similar_users_filtered)
        
        # TODO: Exclude movies target user has already rated
         
        # TODO: Calc weighted score
        # TODO: Sum of weighted scores (for users who rated movie)
        
        
        
        
        