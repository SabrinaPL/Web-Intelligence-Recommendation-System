class SimilarityService:
    def __init__(self, movies_data, algorithm_service):
        self.users = movies_data[0]
        self.ratings_by_user = movies_data[2] # User-based data
        self.ratings_by_movie = movies_data[3] # Movie-based data
        self.algorithm_service = algorithm_service
        self.movie_similarities = {} # I want to store precomputed table of similar movies

    def get_similar_users(self, user_id, algorithm=None):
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
            
            if algorithm == 'pearson':
                similarity = self.algorithm_service.pearson_correlation(
                    target_user_ratings,
                    other_user_ratings
                )    
            else:
                similarity = self.algorithm_service.euclidean_distance(
                    target_user_ratings, 
                    other_user_ratings
                )
            
            similarities[other_user_id] = round(similarity, 4) # I round the score to 4 decimal points
            
        sorted_similarity_list = sorted(similarities.items(), key=lambda x: x[1], reverse=True) # Here I sort the similarity scores in descending order
            
        result = [
            {
                "user_id": user_id,
                "name": self.users[user_id],
                "similarity_score": similarity_score
            }
            for user_id, similarity_score in sorted_similarity_list
        ]

        return result
    
    def precompute_movie_similarities(self, algorithm):
        movie_similarities_table = {}
        movies = list(self.ratings_by_movie.keys())
        
        if algorithm is None:
            print("Algorithm is required to compute movie similarities table")
            
        for i in range(len(movies)):
            target_movie = movies[i]

            for j in range(i + 1, len(movies)):
                movie_to_compare = movies[j]
                
                shared_users = (
                    set(self.ratings_by_movie[target_movie].keys()) &
                    set(self.ratings_by_movie[movie_to_compare].keys())
                )
                
                if not shared_users: # No need to compare if ther are no shared users
                    continue
                
                if target_movie not in movie_similarities_table:
                    movie_similarities_table[target_movie] = {}
                
                ratings_target_movie = [self.ratings_by_movie[target_movie][user] for user in shared_users]
                ratings_movie_to_compare = [self.ratings_by_movie[movie_to_compare][user] for user in shared_users]

                similarity = self.algorithm_service.euclidean_distance(ratings_target_movie, ratings_movie_to_compare)
                
                movie_similarities_table[target_movie][movie_to_compare] = similarity
                movie_similarities_table.setdefault(movie_to_compare, {})[target_movie] = similarity
                
                print(movie_similarities_table)
                
   
            
        # TODO: loop through all movies, find movie to compare (one at a time) that have USER(S) that have rated BOTH movies -> calc sim score on those user ratings
        # TODO: Create two vectors - one with ratings from movie A, the other for movie B
        # TODO: call euclidean distance to calc sim score on those two vectors
        # TODO: store sim in the movie_similarities_table
        # Skip if there are no shared users (that have ratde both movies)
            
    def get_similar_movies(self):
        return self.movie_similarities