/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MoodOverTimeResource } from '../models/MoodOverTimeResource';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AnalyticsService {
    /**
     * Get mood over time
     * Returns mood count grouped by month for current user
     * @returns MoodOverTimeResource Mood over time data
     * @throws ApiError
     */
    public static getMoodOverTime(): CancelablePromise<Array<MoodOverTimeResource>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/analytics/mood-over-time',
        });
    }
}
