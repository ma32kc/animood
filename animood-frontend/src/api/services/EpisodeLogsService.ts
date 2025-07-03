/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EpisodeLogResource } from '../models/EpisodeLogResource';
import type { StoreEpisodeLogRequest } from '../models/StoreEpisodeLogRequest';
import type { UpdateEpisodeLogRequest } from '../models/UpdateEpisodeLogRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EpisodeLogsService {
    /**
     * Get episode logs of current user
     * Returns a list of episode logs for the authenticated user
     * @returns EpisodeLogResource List of episode logs
     * @throws ApiError
     */
    public static getEpisodeLogs(): CancelablePromise<Array<EpisodeLogResource>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/episode-logs',
        });
    }
    /**
     * Create new episode log
     * Creates a new episode log for the authenticated user
     * @param requestBody
     * @returns EpisodeLogResource Episode log created
     * @throws ApiError
     */
    public static createEpisodeLog(
        requestBody: StoreEpisodeLogRequest,
    ): CancelablePromise<EpisodeLogResource> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/episode-logs',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation error`,
            },
        });
    }
    /**
     * Get episode log details
     * Returns details of a specific episode log
     * @param id EpisodeLog ID
     * @returns EpisodeLogResource Episode log details
     * @throws ApiError
     */
    public static getEpisodeLogDetails(
        id: number,
    ): CancelablePromise<EpisodeLogResource> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/episode-logs/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Episode log not found`,
            },
        });
    }
    /**
     * Update episode log
     * Updates an episode log
     * @param id EpisodeLog ID
     * @param requestBody
     * @returns EpisodeLogResource Episode log updated
     * @throws ApiError
     */
    public static updateEpisodeLog(
        id: number,
        requestBody: UpdateEpisodeLogRequest,
    ): CancelablePromise<EpisodeLogResource> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/episode-logs/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete episode log
     * Deletes an episode log
     * @param id EpisodeLog ID
     * @returns any Episode log deleted
     * @throws ApiError
     */
    public static deleteEpisodeLog(
        id: number,
    ): CancelablePromise<{
        message?: string;
    }> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/episode-logs/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Analyze episode log with AI
     * Generates AI comment for the given episode log
     * @param id EpisodeLog ID
     * @returns any AI comment generated
     * @throws ApiError
     */
    public static analyzeEpisodeLog(
        id: number,
    ): CancelablePromise<{
        ai_comment?: string;
    }> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/episode-logs/{id}/analyze',
            path: {
                'id': id,
            },
        });
    }
}
