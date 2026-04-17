import { useState } from 'react';
import { getSessionsApi, logoutSessionApi } from '../services/sessionService';
import { useAuth } from '../context/AuthContext';

let cache: any = null;

export function useSessions() {
    const { token } = useAuth();
    const [sessions, setSessions] = useState(cache || []);
    const [loading, setLoading] = useState(false);

    const fetchSessions = async (force = false) => {
        if (cache && !force) return;

        setLoading(true);
        const data = await getSessionsApi(token!);
        cache = data;
        setSessions(data);
        setLoading(false);
    };

    const logout = async (id: string) => {
        await logoutSessionApi(id, token!);
        await fetchSessions(true);
    };

    return { sessions, loading, fetchSessions, logout };
}