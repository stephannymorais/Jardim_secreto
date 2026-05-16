import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, ScrollView, Image } from 'react-native';

//Componente de Texto
import Texto from '../componentes/Texto'

export default function Sobre() {

  return (
    <ScrollView style={styles.container}>

      <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain"/>

      <Texto estiloEspecifico={styles.titulo}>Jardim Secreto</Texto>

      <Texto estiloEspecifico={styles.texto}>Bem-vindo ao Jardim Secreto, um refúgio de beleza e elegância! Nossa missão é transformar cada momento especial em uma experiência inesquecível através de flores cuidadosamente selecionadas e arranjos únicos.
      {'\n'}{'\n'}
      Cada buquê é confeccionado com muito amor e atenção aos detalhes, utilizando flores frescas de qualidade premium. Nossos floristas experientes trabalham diariamente para criar composições que expressam sentimentos e celebram os momentos mais importantes da sua vida.
      {'\n'}{'\n'}
      Do buquê romântico ao delicado, passando pelos alegres e sofisticados, temos a opção perfeita para cada ocasião. Aniversários, casamentos, pedidos especiais, reconhecimentos ou simplesmente para alegrar o dia de alguém querido.
      {'\n'}{'\n'}
      Todos os produtos são feitos com muito carinho e dedicação. Os atendimentos são realizados por WhatsApp e Instagram para sua comodidade.
      {'\n'}{'\n'}
      Visite nosso catálogo de produtos e encontre o buquê perfeito para expressar seus sentimentos!
      </Texto>

      <StatusBar style="light" animated />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 16,
  },
  titulo: {
    color: '#D946A6',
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