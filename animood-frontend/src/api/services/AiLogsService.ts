/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AiLogResource } from '../models/AiLogResource';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AiLogsService {
    /**
     * Get AI logs of current user
     * Returns a list of AI logs for the authenticated user
     * @returns AiLogResource List of AI logs
     * @throws ApiError
     */
    public static getAiLogs(): CancelablePromise<Array<AiLogResource>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/ai-logs',
        });
    }
}
