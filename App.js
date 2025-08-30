import React, {useState}from 'react';
import { StyleSheet, Text, SafeAreaView, Pressable } from 'react-native';
import Form from './src/components/Form';
/LLAMAR EL HOOK/


export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        APP de Citas Medicas  {""}
        <Text style={styles.titleBold}>Veterinaria</Text>
      </Text>
      <Pressable
        style={styles.btnNuevaCita}
        onPress={() => setModalVisible(!modalVisible)}>
        <Text style={styles.btnTextNuevaCita}>Nueva Cita</Text>
      </Pressable>
      <Form
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08441aff',
  },
  title: {
    textAlign: 'center',
    fontSize: 30,
    color: '#c9cbceff',
    fontWeight: '600',
    marginTop: 60,
  },
  titleBold: {
    fontWeight: '900',
    color: '#ffffffff',
  },
  btnNuevaCita: {
    backgroundColor: '#564196ff',
    padding: 10,
    borderRadius: 20,
    width: '40%',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: 30,
    borderWidth: 1,
    borderColor: '#a552dbff',
   
  },
  btntextNC: {
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 20,
    textTransform: 'uppercase',
  },
});