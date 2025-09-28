import React from 'react';
import { useState } from 'react';

import { View, Text, TextInput, StyleSheet, Button, FlatList } from 'react-native';

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const addTask = () => {
    setTasks([...tasks, {key: Math.random().toString(), value: task}]);

    setTask("");

    }
	return(
    <View style={estilos.container}>
      <View style={estilos.app}>
        <Text style={estilos.titulo}>Lista de Tarefas</Text>

        <TextInput
          style={estilos.input}
          placeholder="Adicionar Nova Tarefa"
          onChangeText={setTask}
          value={task}
        />

        <Button 
          title="Adicionar" 
          color="#602749"  
          onPress={addTask} 
        />


        <FlatList
          data={tasks}
          renderItem={({ item }) => (
            <View>
              <Text style={estilos.tarefas}>{item.value}</Text>
            </View>
          )}
        />
      </View>
    </View>

  )

}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#602749', 
    padding: 10,
  },
  app: {
    width: '90%',
    backgroundColor: '#fff',      
    borderRadius: 20,             
    borderWidth: 2,             
    borderColor: '#B76E79',       
    padding: 20,
    shadowColor: '#000',         
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#602749',
    marginBottom: 20,
  },
  input: {
    borderRadius: 15,
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#B76E79',
    height: 50,
    marginBottom: 20,
    fontSize: 18,
    textAlign: 'center',
    backgroundColor: '#fff',
    color: '#602749',
  },
  tarefas: {
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#B76E79',
    color: '#602749',
    marginBottom: 10,
    paddingBottom: 5,
  },
});
