import { View, Text, Button } from 'react-native';

export default function SessionList({ session: { deviceId, isActive, _id }, onLogout }: { session: { deviceId: string; isActive: boolean; _id: string }; onLogout: (id: string) => void }) {
    return (
        <View style={{ marginBottom: 12, borderBottomWidth: 1, paddingBottom: 10 }}>
            <Text>Device: {deviceId}</Text>
            <Text>Status: {isActive ? 'Active' : 'Inactive'}</Text>

            {isActive && (
                <Button title="Logout" onPress={() => onLogout(_id)} />
            )}
        </View>
    );
}