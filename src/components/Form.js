import {Text, Modal, SafeAreaView,ScrollView, StyleSheet, View, TextInput, Pressable} from 'react-native'
import React from 'react'

export default function Formulario({ modalVisible, setModalVisible }) {
  return (
    <Modal animationType="fade" visible={modalVisible}>
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <Text style={styles.titulo}>
            Nueva {""} <Text style={styles.tituloBold}>Cita</Text>{" "}
          </Text>
          <View style={styles.field}>
            <Text style={styles.label}>Nombre Paciente</Text>
            <TextInput style={styles.input} placeholder="Paciente" />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Nombre Propietario</Text>
            <TextInput style={styles.input} placeholder="Propietario" />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Correo</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              keyboardType="email-address"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Celular</Text>
            <TextInput
              style={styles.input}
              placeholder="Celular"
              keyboardType="phone-pad"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Síntomas</Text>
            <TextInput style={styles.input} placeholder="Síntomas" />
          </View>
          <Pressable
            style={styles.btnCerrar}
            onPress={() => setModalVisible(!modalVisible)}
          >
            <Text style={styles.btnTextCerrar}>Cerrar</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1d6b61ff",
  },
  titulo: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: "600",
    color: "#FFF",
  },
  tituloBold: {
    fontWeight: "900",
    color: "#FFF",
  },
  field: {
    marginTop: 20,
    marginHorizontal: 30,
  },
  label: {
    color: "#FFF",
    marginBottom: 10,
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  btnCerrar: {
    backgroundColor: "#0a224eff",
    padding: 15,
    marginTop: 30,
    marginHorizontal: 30,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FFF",
  },
  btnTextCerrar: {
    textAlign: "center",
    color: "#FFF",
    fontSize: 20,
    fontWeight: "900",
    textTransform: "uppercase",
    
  },
});
