/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AuthTokenResource } from '../models/AuthTokenResource';
import type { LoginRequest } from '../models/LoginRequest';
import type { RegisterRequest } from '../models/RegisterRequest';
import type { UserResource } from '../models/UserResource';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthenticationService {
    /**
     * Register new user
     * Registers a new user and returns the user object with token
     * @param requestBody
     * @returns any User created
     * @throws ApiError
     */
    public static registerUser(
        requestBody: RegisterRequest,
    ): CancelablePromise<{
        token: string;
        user: UserResource;
    }> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/register',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation error`,
            },
        });
    }
    /**
     * Login user
     * Authenticates a user and returns an access token
     * @param requestBody
     * @returns AuthTokenResource Authentication token
     * @throws ApiError
     */
    public static loginUser(
        requestBody: LoginRequest,
    ): CancelablePromise<AuthTokenResource> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/login',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Invalid credentials`,
                422: `Validation error`,
            },
        });
    }
    /**
     * Logout user
     * Revokes the current user's access token
     * @returns any User logged out
     * @throws ApiError
     */
    public static logoutUser(): CancelablePromise<{
        message?: string;
    }> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/logout',
        });
    }
    /**
     * Get current user
     * Returns the authenticated user object
     * @returns UserResource Current user data
     * @throws ApiError
     */
    public static getCurrentUser(): CancelablePromise<UserResource> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/me',
        });
    }
}
