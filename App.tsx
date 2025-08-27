import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Switch, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export default function App() {

  const [darkTema, setDarkTema] = useState(false);

  useEffect(() => {
    carregarTema();
  }, []);
  
  const trocarTema = () => {
    setDarkTema(!darkTema);
    salvarTema(!darkTema);
  }

  const salvarTema = async (isDark: boolean) => {
    try {
      await AsyncStorage.setItem('@theme', JSON.stringify(isDark));
    } catch (error) {
      console.log('Erro ao salvar tema: ', error);
    }
  }

  const carregarTema = async () => {
    try {
      const stored = await AsyncStorage.getItem('@theme');
      if (stored !== null) {
        setDarkTema(JSON.parse(stored));
      }
    } catch (error) {
      console.log('Erro ao carregar tema: ', error);
    }
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: darkTema ? '#000' : '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
  
      temaContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 30,
      marginTop: 30,
    },
  
    temaTexto: {
      fontSize: 16,
      color: darkTema ? '#fff' : '#000',
    },
  
    temaTitulo: {
      fontSize: 25,
      color: darkTema ? '#fff' : '#000',
    }
  });

  return (
    <View style={styles.container}>
      <View style={styles.temaContainer}>
        <Text style={styles.temaTexto}>{darkTema ? "Modo Escuro" : "Modo Claro"}</Text>
        <Switch value={darkTema} onValueChange={trocarTema}></Switch>
      </View>
      <View style={styles.temaContainer}>
        <Text style={styles.temaTitulo}>Anotações Simples</Text>
      </View>
      
    </View>
  );
}


