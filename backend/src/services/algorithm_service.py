class AlgorithmService:
    def euclidean_distance(self, ratings1, ratings2):
        similarity = 0
        
        for rating1, rating2 in zip(ratings1, ratings2):
            similarity += (rating1 - rating2) ** 2
            
        return 1 / (1 + similarity)