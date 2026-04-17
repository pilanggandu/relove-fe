import { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useSessions } from '../hooks/useSessions';
import SessionList from '../components/SessionList';

export default function SessionsScreen() {
    const { sessions, loading, fetchSessions, logout } = useSessions();

    useEffect(() => {
        fetchSessions();
    }, []);

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18, marginBottom: 10 }}>
                My Sessions
            </Text>

            {loading && <ActivityIndicator />}

            {sessions.map((s: any) => (
                <SessionList key={s._id} session={s} onLogout={logout} />
            ))}
        </View>
    );
}