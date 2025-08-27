import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import CasualDog from '../Images/casual_dog.png';
import Google from '../Images/Google.png';

const windowWidth = Dimensions.get('window').width;

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Image source={CasualDog} style={styles.image} />
            <Text style={styles.titulo}>Ótimo Dia!</Text>

            <TouchableOpacity style={styles.buttonContainer} onPress={() => navigation.navigate('Profile')}>
                <Image source={Google} style={styles.Google} />
                <Text style={styles.buttonText}>Faça login com o Google</Text>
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
    },
    imagem: {
        width: 200,
        height: 200,
        resizeMode: 'contain',
        marginBottom: 20,
    },
    titulo: {
        fontSize: 24,
        marginBottom: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4285F4',
        padding: 10,
        borderRadius: 5,
    },
    Google: {
        width: 20,
        height: 20,
        marginRight: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
});
