/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UpdateUserCustomizationRequest } from '../models/UpdateUserCustomizationRequest';
import type { UserSettingResource } from '../models/UserSettingResource';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SettingsService {
    /**
     * Get user settings
     * @returns UserSettingResource Current user settings
     * @throws ApiError
     */
    public static getUserSettings(): CancelablePromise<UserSettingResource> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/profile/settings',
        });
    }
    /**
     * Update user settings
     * @param requestBody
     * @returns UserSettingResource Updated user settings
     * @throws ApiError
     */
    public static updateUserSettings(
        requestBody: UpdateUserCustomizationRequest,
    ): CancelablePromise<UserSettingResource> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/profile/settings',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
