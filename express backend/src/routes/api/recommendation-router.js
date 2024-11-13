import express from 'express'

import { RecommendationController } from '../../controllers/recommendation-controller.js'

export const recommendationRouter = express.Router()

const controller = new RecommendationController()

recommendationRouter.get('/:userId', controller.getMovieRecommendations)