/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomizationItemResource } from '../models/CustomizationItemResource';
import type { SelectCustomizationItemRequest } from '../models/SelectCustomizationItemRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomizationService {
    /**
     * Get available customization items grouped by type
     * @returns any Grouped customization items
     * @throws ApiError
     */
    public static getCustomizationItems(): CancelablePromise<{
        avatar?: Array<CustomizationItemResource>;
        frame?: Array<CustomizationItemResource>;
        cover?: Array<CustomizationItemResource>;
        sticker?: Array<CustomizationItemResource>;
        status?: Array<CustomizationItemResource>;
        skin?: Array<CustomizationItemResource>;
    }> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/customizations',
        });
    }
    /**
     * Select or buy a customization item for the current user
     * @param requestBody
     * @returns CustomizationItemResource Selection or purchase successful
     * @throws ApiError
     */
    public static selectCustomizationItem(
        requestBody: SelectCustomizationItemRequest,
    ): CancelablePromise<CustomizationItemResource> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/customizations/select',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                403: `Insufficient funds or access denied`,
                404: `Item not found`,
            },
        });
    }
}
