import { api } from './api';

export const loginApi = (data: any) => {
    return api('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
    });
};

export const registerApi = (data: any) => {
    return api('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
    });
};