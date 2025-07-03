/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnimeResource } from './AnimeResource';
export type EpisodeLogResource = {
    id: number;
    anime: AnimeResource;
    episode_number: number;
    mood: string;
    text: string | null;
    ai_response?: string | null;
    created_at: string;
};

