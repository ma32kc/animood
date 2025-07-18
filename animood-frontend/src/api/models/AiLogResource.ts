/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnimeResource } from './AnimeResource';
import type { EpisodeLogResource } from './EpisodeLogResource';
export type AiLogResource = {
    id: number;
    episode_log: EpisodeLogResource;
    mood: string;
    input_text: string;
    recommendations: Array<(AnimeResource | {
        title?: string;
    })>;
    created_at: string;
};

