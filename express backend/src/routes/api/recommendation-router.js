import express from 'express'

import { RecommendationController } from '../../controllers/recommendation-controller.js'

export const recommendationRouter = express.Router();
const controller = new RecommendationController();

recommendationRouter.get('/movies/euclidean/:userId', controller.getMovieRecommendationsWithEuclidean);

recommendationRouter.get('/movies/pearson/:userId', controller.getMovieRecommendationsWithPearson);

recommendationRouter.get('/users/euclidean/:userId', controller.getUserSimilaritiesToOtherUsersWithEuclidean);

recommendationRouter.get('/users/pearson/:userId', controller.getUserSimilaritiesToOtherUsersWithPearson);
