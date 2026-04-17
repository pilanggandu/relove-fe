import { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { registerApi } from '../services/authService';

export default function RegisterScreen({ navigation }: { navigation: any }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = async () => {
        try {
            await registerApi({ email, password });
            navigation.navigate('Login');
        } catch (err: any) {
            console.log(err.message);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text>Register</Text>

            <TextInput placeholder="Email" onChangeText={setEmail} />
            <TextInput placeholder="Password" secureTextEntry onChangeText={setPassword} />

            <Button title="Register" onPress={handleRegister} />
        </View>
    );
}