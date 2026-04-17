import { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { loginApi } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }: { navigation: any }) {
    const { setToken } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        try {
            const res = await loginApi({
                email,
                password,
                deviceId: 'mobile',
            });

            setToken(res.accessToken);
        } catch (err: any) {
            console.log(err.message);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text>Login</Text>

            <TextInput placeholder="Email" onChangeText={setEmail} />
            <TextInput placeholder="Password" secureTextEntry onChangeText={setPassword} />

            <Button title="Login" onPress={handleLogin} />

            <Button
                title="Go to Register"
                onPress={() => navigation.navigate('Register')}
            />
        </View>
    );
}