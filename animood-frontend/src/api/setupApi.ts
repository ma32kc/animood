import { OpenAPI } from '../api/core/OpenAPI';

export function setupApiAuthToken() {
    OpenAPI.TOKEN = async () => {
        const token = localStorage.getItem('auth_token');
        return token ?? '';  // чтобы точно вернуть string
    };
}
