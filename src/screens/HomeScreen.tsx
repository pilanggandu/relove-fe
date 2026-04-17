import { View, Text, Button } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen({ navigation: { navigate } }: { navigation: any }) {
    const { setToken } = useAuth();

    return (
        <View style={{ padding: 20 }}>
            <Text>Home Screen</Text>

            <Button
                title="My Sessions"
                onPress={() => navigate('Sessions')}
            />

            <Button title="Logout" onPress={() => setToken(null)} />
        </View>
    );
}