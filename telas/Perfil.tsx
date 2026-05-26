import { StyleSheet, ScrollView, View, Image, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import Texto from '../componentes/Texto';

export default function Perfil() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [fotoUri, setFotoUri] = useState(require('../assets/logo.png'));

  const handleFotoCamera = () => {
    // Aqui você pode integrar com uma biblioteca de câmera/galeria como expo-image-picker
    console.log('Abrir câmera/galeria para mudar foto');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.fotoPerfil}>
        <Image source={fotoUri} style={styles.foto} />
        <TouchableOpacity style={styles.botaoCamera} onPress={handleFotoCamera}>
          <Ionicons name="camera" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.formulario}>
        <Texto estiloEspecifico={styles.label}>Nome</Texto>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          placeholderTextColor="#999"
          value={nome}
          onChangeText={setNome}
        />

        <Texto estiloEspecifico={styles.label}>Email</Texto>
        <TextInput
          style={styles.input}
          placeholder="Digite seu email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Texto estiloEspecifico={styles.label}>WhatsApp</Texto>
        <TextInput
          style={styles.input}
          placeholder="Digite seu WhatsApp"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          value={whatsapp}
          onChangeText={setWhatsapp}
        />

        <TouchableOpacity style={styles.botaoSalvar}>
          <Texto estiloEspecifico={styles.textoSalvar}>Salvar Alterações</Texto>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 16,
  },
  fotoPerfil: {
    alignItems: 'center',
    marginVertical: 30,
  },
  foto: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#D12B64',
  },
  botaoCamera: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#D12B64',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#1A1A1A',
  },
  formulario: {
    marginBottom: 50,
  },
  label: {
    color: '#D12B64',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#D12B64',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1A1A1A',
    fontFamily: 'FontePadrao',
  },
  botaoSalvar: {
    backgroundColor: '#D12B64',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  textoSalvar: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
