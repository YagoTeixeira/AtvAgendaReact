import { ScrollView, View, Text, StyleSheet } from "react-native";
import Agenda from "./componentes/Agenda";

export default function App() {
    return (
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.container}>
            
        <Text style={styles.titulo}>Agenda de Inscrições</Text>

        <View style={styles.view}>
        <Text style={styles.subtitulo}>Feira de Tecnologia</Text>
        <Agenda  data="25/06/2026" horario="15:30" local="Sala 02" vagas={220} inscricao="Aberta"/>
        </View>

         <View style={styles.view}>
        <Text style={styles.subtitulo}>Apresentação de Projetos</Text>
        <Agenda data="30/11/2026" horario="14:00" local="Pátio" vagas={0} inscricao="Encerrada"/>
        </View>

        <View style={styles.view}>
        <Text style={styles.subtitulo}>Exposição de Robôs</Text>
        <Agenda data="01/07/2026" horario="17:00" local="Laboratório 07" vagas={100} inscricao="Aberta"/>
        </View>

        <View style={styles.view}>
        <Text style={styles.subtitulo}>Palestra de IA</Text>
        <Agenda data="27/10/2026" horario="13:00" local="Sala de Apresentação" vagas={56} inscricao="Aberta"/>
        
        </View>

      </ScrollView>
    )
  }

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: "#f0f0f0"
  },
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    padding: 20,
    minHeight: "100%"
  },
  titulo: {
    padding: 25,
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    justifyContent: "center"

  },
  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
    paddingBottom: 10
  },
  view: {
    backgroundColor: "white",
    padding: 15,
    margin: 10,
    borderRadius: 10
  }
  
});