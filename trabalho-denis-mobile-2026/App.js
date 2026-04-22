import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, SafeAreaView } from 'react-native';

export default function App() {
  const [idade, setIdade] = useState('');

  // Convertemos o texto para número para a comparação
  const idadeNumerica = parseInt(idade);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.label}>Digite sua idade:</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Ex: 25"
          keyboardType="numeric"
          value={idade}
          onChangeText={(valor) => setIdade(valor)}
        />

        {/* Verificamos se há algo digitado antes de exibir a mensagem */}
        {idade !== '' && (
          <Text style={[
            styles.resultado, 
            idadeNumerica >= 18 ? styles.permitido : styles.negado
          ]}>
            {idadeNumerica >= 18 ? "Acesso Permitido" : "Acesso Negado"}
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    color: '#333',
  },
  input: {
    width: '80%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
  },
  resultado: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
  },
  permitido: {
    color: '#2e7d32', // Verde
  },
  negado: {
    color: '#d32f2f', // Vermelho
  },
});