/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateUserCustomizationRequest = {
    /**
     * UI theme
     */
    theme: UpdateUserCustomizationRequest.theme;
    /**
     * Avatar identifier or path
     */
    avatar?: string | null;
    /**
     * Mood emoji
     */
    mood_emoji?: string | null;
};
export namespace UpdateUserCustomizationRequest {
    /**
     * UI theme
     */
    export enum theme {
        DARK = 'dark',
        LIGHT = 'light',
    }
}

