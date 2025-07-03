/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AiLogResource } from '../models/AiLogResource';
import type { GenerateRecommendationRequest } from '../models/GenerateRecommendationRequest';
import type { RecommendationResponseResource } from '../models/RecommendationResponseResource';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RecommendationsService {
    /**
     * Generate anime recommendations based on mood and feedback
     * Returns a list of 3 anime recommendations based on user's mood and feedback for an anime
     * @param requestBody
     * @returns RecommendationResponseResource Recommendations generated
     * @throws ApiError
     */
    public static generateRecommendations(
        requestBody: GenerateRecommendationRequest,
    ): CancelablePromise<RecommendationResponseResource> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/recommendations/generate',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation error`,
            },
        });
    }
    /**
     * Get recommendations history
     * Returns history of AI recommendations for the user
     * @returns AiLogResource Recommendations history
     * @throws ApiError
     */
    public static getRecommendationsHistory(): CancelablePromise<Array<AiLogResource>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/recommendations/history',
        });
    }
    /**
     * Delete AI log (recommendation)
     * Deletes an AI log (recommendation) for the authenticated user
     * @param id AiLog ID
     * @returns any AI log deleted
     * @throws ApiError
     */
    public static deleteAiLog(
        id: number,
    ): CancelablePromise<{
        message?: string;
    }> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/ai-logs/{id}',
            path: {
                'id': id,
            },
            errors: {
                403: `Forbidden`,
                404: `AI log not found`,
            },
        });
    }
    /**
     * Re-run AI recommendation
     * Re-generates recommendations based on existing AiLog
     * @param id AiLog ID
     * @returns RecommendationResponseResource New recommendations
     * @throws ApiError
     */
    public static reRunRecommendation(
        id: number,
    ): CancelablePromise<RecommendationResponseResource> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/recommendations/re-run/{id}',
            path: {
                'id': id,
            },
            errors: {
                403: `Forbidden`,
                404: `AiLog not found`,
            },
        });
    }
}
