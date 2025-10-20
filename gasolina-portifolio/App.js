 import React, { useState } from 'react';
import { Text, SafeAreaView, StyleSheet, TextInput, TouchableOpacity, View, Image } from 'react-native';

// Substitua 'your-image.png' pelo nome da sua imagem
const imagePath = require('./assets/file.png');

export default function App() {
  const [pg, setPg] = useState('');
  const [pe, setPe] = useState('');
  const [pf, setPf] = useState(0);
  const [resultado, setResultado] = useState("?");

  const calcularPreco = () => {
    const a = parseFloat(pg);
    const p = parseFloat(pe);
    
    if (isNaN(a) || isNaN(p) || a <= 0 || p <= 0) {
      setResultado('Por favor, insira preços válidos.');
      setPf(0);
      return;
    }
    
    const r = p / a;
    setPf(r);

    if (r <= 0.7) {
      setResultado('Etanol vale mais a pena.');
    } else {
      setResultado('Gasolina vale mais a pena.');
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image 
          source={imagePath} 
          style={styles.image} 
          resizeMode="contain"
        />
      </View>
      
      <Text style={styles.appTitle}>Calculadora de Combustíveis</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Preço da Gasolina:</Text>
        <TextInput
          style={styles.input}
          placeholder="Entre com o preço da gasolina"
          placeholderTextColor="#4b8a08"
          value={pg}
          onChangeText={setPg}
          keyboardType="numeric"
        />
      </View>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Preço do Etanol:</Text>
        <TextInput
          style={styles.input}
          placeholder="Entre com o preço do etanol"
          placeholderTextColor="#4b8a08"
          value={pe}
          onChangeText={setPe}
          keyboardType="numeric"
        />
      </View>

      <TouchableOpacity onPress={calcularPreco} style={styles.button}>
        <Text style={styles.buttonText}>Obter resultado</Text>
      </TouchableOpacity>
      
      <Text style={styles.result}>Resultado: {pf.toFixed(2)}</Text>
      <Text style={styles.conclusion}>Conclusão: {resultado}</Text>

      <View style={styles.infoContainer}>
        <Text style={styles.info}>Se o resultado for igual ou maior que 0,7, gasolina é melhor, senão, etanol.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    padding: 16,
  },
  imageContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 150,
  },
  appTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#2e8b57',
  },
  inputContainer: {
    marginBottom: 20,
    width: '80%',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 10,
    color: '#2e8b57',
  },
  input: {
    borderWidth: 1,
    borderColor: '#2e8b57',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  button: {
    backgroundColor: '#f4c542',
    padding: 15,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
    marginVertical: 20,
  },
  buttonText: {
    color: '#2e8b57',
    fontSize: 16,
    fontWeight: 'bold',
  },
  result: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#2e8b57',
  },
  conclusion: {
    fontSize: 16,
    marginVertical: 5,
    fontWeight: '400',
    color: '#2e8b57',
  },
  infoContainer: {
    borderWidth: 1,
    borderColor: '#4b8a08',
    borderRadius: 5,
    padding: 10,
    marginTop: 15,
    width: '80%',
    backgroundColor: '#ffffff',
  },
  info: {
    fontSize: 14,
    color: '#4b8a08',
    textAlign: 'center',
  },
});
