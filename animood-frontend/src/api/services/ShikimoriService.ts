/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ShikimoriService {
    /**
     * Search anime in Shikimori
     * Searches anime in Shikimori API
     * @param query Search query
     * @returns any Search results
     * @throws ApiError
     */
    public static searchShikimoriAnime(
        query: string,
    ): CancelablePromise<Array<Record<string, any>>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/shikimori/search',
            query: {
                'query': query,
            },
        });
    }
    /**
     * Get anime by ID from Shikimori
     * Gets full anime info from Shikimori API
     * @param id Shikimori Anime ID
     * @returns any Anime data
     * @throws ApiError
     */
    public static getShikimoriAnimeById(
        id: number,
    ): CancelablePromise<Record<string, any>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/shikimori/anime/{id}',
            path: {
                'id': id,
            },
        });
    }
}
