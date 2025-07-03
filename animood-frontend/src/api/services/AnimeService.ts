/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnimeResource } from '../models/AnimeResource';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AnimeService {
    /**
     * Get list of anime with search, filters, offset, and limit
     * Returns a list of anime with optional search, filters, and offset/limit pagination for infinite scroll
     * @param offset Number of items to skip
     * @param limit Number of items to return
     * @param search Search by anime title
     * @param status Filter by anime status (e.g., ongoing, released)
     * @param rating Filter by anime rating (e.g., G, PG-13, R)
     * @param airedFrom Filter by anime aired_on date from (YYYY-MM-DD)
     * @param order Order anime by field (e.g., popularity, aired_on)
     * @returns any List of anime with offset pagination
     * @throws ApiError
     */
    public static getAnimeList(
        offset?: number,
        limit: number = 24,
        search?: string,
        status?: string,
        rating?: string,
        airedFrom?: string,
        order: 'popularity' | 'aired_on' = 'popularity',
    ): CancelablePromise<{
        data?: Array<AnimeResource>;
        total?: number;
        offset?: number;
        limit?: number;
    }> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/anime',
            query: {
                'offset': offset,
                'limit': limit,
                'search': search,
                'status': status,
                'rating': rating,
                'aired_from': airedFrom,
                'order': order,
            },
        });
    }
    /**
     * Get anime details
     * Returns details of a specific anime
     * @param id Anime ID
     * @returns AnimeResource Anime details
     * @throws ApiError
     */
    public static getAnimeDetails(
        id: number,
    ): CancelablePromise<AnimeResource> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/anime/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Anime not found`,
            },
        });
    }
    /**
     * Import anime from Shikimori
     * Imports anime by shikimori_id into local database
     * @param requestBody
     * @returns AnimeResource Imported anime
     * @throws ApiError
     */
    public static importAnimeFromShikimori(
        requestBody: {
            shikimori_id: number;
        },
    ): CancelablePromise<AnimeResource> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/anime/import',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation error`,
            },
        });
    }
}
