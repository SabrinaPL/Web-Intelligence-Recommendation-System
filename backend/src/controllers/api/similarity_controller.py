# from flask import request, jsonify

class SimilarityController:
    def __init__(self, similarity_service):
        self.similarity_service = similarity_service