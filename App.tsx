import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Switch, Text, TextInput, View, FlatList, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

type Nota = {
  id: string;
  anotacao: string;
  data: string;
}

export default function App() {

  const [darkTema, setDarkTema] = useState(false);
  const [anotacao, setAnotacao] = useState('');
  const [notas, setNotas] = useState<Nota []>([]);

  useEffect(() => {
    carregarTema();
    carregarNotas();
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

    const salvarNotas = async (newNotes: Nota[]) => {
    try {
      await AsyncStorage.setItem('@notes', JSON.stringify(newNotes));
    } catch (error) {
      console.log("ERRO: ", error);
    }
  };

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

    const carregarNotas = async () => {
    try {
      const stored = await AsyncStorage.getItem('@notes');
      if (stored) {
        setNotas(JSON.parse(stored) as Nota[]);
      }
    } catch (error) {
      console.log("Erro ao carregar notas", error);
    }
  }

   const limparNotas = async () => {
    const stored = await AsyncStorage.removeItem('@notes');
    setNotas([])
  }

   const adicionarAnotacao = async () => {
    if (anotacao.trim().length > 0){
      const novoArray: Nota[] = [
        ...notas,
        {id: Date.now().toString(), anotacao: anotacao,
          data: new Date().toLocaleDateString()
        }
      ]
      setNotas(novoArray);
      salvarNotas(novoArray);
      setAnotacao(''); //limpa o campo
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
    },

    entrada: {
      borderWidth: 1,
      borderColor: darkTema ? '#aaa' : '#333',
      backgroundColor: darkTema ? '#333' : '#aaa',
      color: darkTema ? '#fff' : '#000',
      padding: 10,

    }, 

    nota: {
      fontSize: 16,
      borderBottomWidth: 1,
      borderBottom: 1,
      backgroundColor: darkTema ? '#333' : '#aaa',
      color: darkTema ? '#fff' : '#000',
      padding: 10,

    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.temaContainer}>
        <Text style={styles.temaTexto}>{darkTema ? "Modo Escuro" : "Modo Claro"}</Text>
        <Switch value={darkTema} onValueChange={trocarTema}></Switch>
      </View>
      <View style={styles.temaContainer}>
        <Text style={styles.temaTitulo}>Anotações Simples</Text>
        <TextInput
        style={styles.?}
        placeholder='Digite sua anotação...'
        placeholderTextColor={darkTema ? '#fff' : '#000'}
        value={anotacao}
        onChangeText={setAnotacao}
        />
        <Button
        title='Adicionar Nota'
        onPress={adicionarAnotacao}
        />
        <FlatList 
          data={notas}
          keyExtractor={(item) => item.id}
          renderItem={({item}) => (
            <View>
              <Text style={styles.?}>
                {item.anotacao}
              </Text>
              <Text style={styles.?}>
                {item.data}
              </Text>
            </View>
          )}
        /> 
        <Pressable 
          onPress={limparNotas}
          style={styles.?}
        >
          <Text style={}>Limpar anotações</Text>
        </Pressable>
      </View>
      
    </View>
  );
}


