import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
      <Text 
        style={{ color: contador < 0 ? 'red' : 'green', fontSize: 40 }}>
          Você clicou {contador} vezes!
      </Text>
      <Button title="Me adiciona" onPress={() => setContador(contador+1)}></Button>
      <Button title="Me subtrai" onPress={() => setContador(contador-1)}></Button>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontSize: 40,
    color: 'green',
  },
});