import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function FocusAI() {
  const [nombre, setNombre] = useState("");
  const [materia, setMateria] = useState("");
  const [inicio, setInicio] = useState("");
  const [fin, setFin] = useState("");
  const [detalles, setDetalles] = useState("");
  const [resultado, setResultado] = useState(null);

  const generarProyecto = () => {
    setResultado({
      nombre,
      materia,
      inicio,
      fin,
      detalles,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Nexus</Text>
        <View style={styles.avatar} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.title}>Generar Plan de Proyecto</Text>
          <Text style={styles.subtitle}>
            FocusAI diseñará tu plan automáticamente.
          </Text>
        </View>

        <TextInput
          placeholder="Nombre del proyecto"
          placeholderTextColor="#888"
          value={nombre}
          onChangeText={setNombre}
          style={styles.input}
        />

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={materia}
            onValueChange={(itemValue) => setMateria(itemValue)}
            dropdownIconColor="#fff"
            style={styles.picker}
          >
            <Picker.Item label="Seleccionar materia" value="" />
            <Picker.Item
              label="Ingeniería de Sistemas"
              value="Ingeniería de Sistemas"
            />
            <Picker.Item
              label="Arquitectura de Software"
              value="Arquitectura de Software"
            />
          </Picker>
        </View>

        <TextInput
          placeholder="Fecha de inicio (YYYY-MM-DD)"
          placeholderTextColor="#888"
          value={inicio}
          onChangeText={setInicio}
          style={styles.input}
        />

        <TextInput
          placeholder="Fecha de entrega (YYYY-MM-DD)"
          placeholderTextColor="#888"
          value={fin}
          onChangeText={setFin}
          style={styles.input}
        />

        <TextInput
          placeholder="Describe el proyecto..."
          placeholderTextColor="#888"
          value={detalles}
          onChangeText={setDetalles}
          multiline
          numberOfLines={4}
          style={[styles.input, styles.textarea]}
        />

        <TouchableOpacity style={styles.button} onPress={generarProyecto}>
          <Text style={styles.buttonText}>Generar</Text>
        </TouchableOpacity>

        {resultado && (
          <View style={styles.resultado}>
            <Text style={styles.resultText}>
              Proyecto: {resultado.nombre}
            </Text>
            <Text style={styles.resultText}>
              Materia: {resultado.materia}
            </Text>
            <Text style={styles.resultText}>
              Inicio: {resultado.inicio}
            </Text>
            <Text style={styles.resultText}>
              Entrega: {resultado.fin}
            </Text>
            <Text style={styles.resultText}>
              Detalles: {resultado.detalles}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111111",
  },
  header: {
    marginTop: 50,
    paddingHorizontal: 20,
    height: 70,
    backgroundColor: "#191919",
    borderBottomWidth: 1,
    borderBottomColor: "#333",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: "#3B82F6",
    fontSize: 24,
    fontWeight: "900",
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "#444",
  },
  content: {
    padding: 20,
    gap: 15,
  },
  section: {
    marginBottom: 10,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  subtitle: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 4,
  },
  input: {
    backgroundColor: "#252525",
    color: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  textarea: {
    height: 100,
    textAlignVertical: "top",
  },
  pickerContainer: {
    backgroundColor: "#252525",
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
  },
  picker: {
    color: "#fff",
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  resultado: {
    marginTop: 20,
    backgroundColor: "#1E1E1E",
    padding: 15,
    borderRadius: 12,
  },
  resultText: {
    color: "#4ADE80",
    marginBottom: 6,
    fontSize: 14,
  },
});