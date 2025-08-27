import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput, Dimensions } from 'react-native';
import Facebook from '../Images/Facebook.png';

const windowWidth = Dimensions.get('window').width;

export default function Profile({ navigation }) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Acesse</Text>
            <Text style={styles.subtitulo}>Com E-Mail e Senha</Text>

            <TextInput
                style={styles.input}
                placeholder="Digite seu e-mail"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
            />

            <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                value={senha}
                onChangeText={setSenha}
                keyboardType='number'
                secureTextEntry
            />

            <TouchableOpacity style={styles.buttonContainer}>
                <Image source={Facebook} style={styles.icon} />
                <Text style={styles.buttonText}>Continuar com Facebook</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f8ff',
        paddingHorizontal: 20,
    },
    titulo: {
        fontSize: 28,
        marginBottom: 10,
        fontWeight: 'bold',
        color: '#333',
    },
    subtitulo: {
        fontSize: 16,
        marginBottom: 20,
        color: '#555',
    },
    input: {
        width: '100%',
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        backgroundColor: '#fff',
    },
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#3b5998',
        padding: 12,
        borderRadius: 5,
        marginTop: 10,
    },
    icon: {
        width: 20,
        height: 20,
        marginRight: 10,
        resizeMode: 'contain',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
});
