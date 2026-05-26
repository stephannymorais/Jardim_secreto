import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, ScrollView, Image, View } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';

//Componente de Texto
import Texto from '../componentes/Texto'

export default function Sobre() {
  return (
    <ScrollView style={styles.container}>

      <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />

      <Texto estiloEspecifico={styles.titulo}>Jardim Secreto</Texto>

      <Texto estiloEspecifico={styles.texto}>
        Bem-vindo ao Jardim Secreto! Nossa marca nasceu de uma linda história de amor: para expressar seus sentimentos, John cultivava as flores mais raras e delicadas para presentear Mary. Esse gesto de carinho transformou-se em um refúgio de beleza, onde cada pétala carrega uma promessa de afeto.
        {'\n'}{'\n'}
        Inspirados por esse romance, criamos buquês exclusivos com flores frescas de qualidade premium. Nossos arranjos são feitos para traduzir sentimentos e celebrar momentos especiais, como aniversários, casamentos ou um gesto espontâneo para alegrar o dia de quem você ama.
        {'\n'}{'\n'}
        Trabalhamos com carinho, dedicação e atendimento personalizado via WhatsApp e Instagram para sua maior comodidade.
        {'\n'}{'\n'}
        Visite nosso catálogo e encontre a composição perfeita para florescer a sua própria história!
      </Texto>

      <StatusBar style="light" animated />

    </ScrollView >


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 16,
  },
  titulo: {
    color: '#D12B64',
    paddingVertical: 12,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  texto: {
    color: '#FFFFFF',
    paddingVertical: 12,
  },
  logo: {
    width: 300,
    height: 300,
    alignSelf: "center",
  },
});