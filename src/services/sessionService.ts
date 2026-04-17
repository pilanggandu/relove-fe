import { api } from './api';

export const getSessionsApi = (token: string) => {
    return api('/sessions', {}, token);
};

export const logoutSessionApi = (id: string, token: string) => {
    return api(`/sessions/${id}/logout`, {
        method: 'POST',
    }, token);
};