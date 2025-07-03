/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EmotionsStatsResponseResource } from '../models/EmotionsStatsResponseResource';
import type { ProfileSummaryResource } from '../models/ProfileSummaryResource';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProfileService {
    /**
     * Get anime personality summary
     * Returns an AI-generated personality summary based on user mood logs
     * @returns ProfileSummaryResource Profile summary
     * @throws ApiError
     */
    public static getProfileSummary(): CancelablePromise<ProfileSummaryResource> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/profile/summary',
        });
    }
    /**
     * Get emotions statistics
     * Returns statistics of user emotions
     * @returns EmotionsStatsResponseResource Emotions statistics
     * @throws ApiError
     */
    public static getEmotionsStats(): CancelablePromise<EmotionsStatsResponseResource> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/profile/emotions-stats',
        });
    }
    /**
     * Get top anime by mood
     * Returns top anime for each mood based on user episode logs
     * @returns any Top anime by mood
     * @throws ApiError
     */
    public static getTopAnimeByMood(): CancelablePromise<Array<{
        mood?: string;
        anime?: Array<{
            id?: number;
            title?: string;
            image?: string;
        }>;
    }>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/profile/top-anime',
        });
    }
}
