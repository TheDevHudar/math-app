import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import MathTable from './components/MathTable';
import BasicMathLesson from './components/BasicMathLesson';

const Stack = createStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🧮 App de Matemática para Crianças</Text>
        <Text style={styles.subtitle}>Aprenda brincando com números!</Text>
      </View>
      
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.button, styles.additionButton]}
          onPress={() => navigation.navigate('AdditionTable')}
        >
          <Text style={styles.buttonText}>➕ Tabuada de Adição</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.subtractionButton]}
          onPress={() => navigation.navigate('SubtractionTable')}
        >
          <Text style={styles.buttonText}>➖ Tabuada de Subtração</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.multiplicationButton]}
          onPress={() => navigation.navigate('MultiplicationTable')}
        >
          <Text style={styles.buttonText}>✖️ Tabuada de Multiplicação</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.divisionButton]}
          onPress={() => navigation.navigate('DivisionTable')}
        >
          <Text style={styles.buttonText}>➗ Tabuada de Divisão</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.lessonsButton]}
          onPress={() => navigation.navigate('BasicMathLessons')}
        >
          <Text style={styles.buttonText}>📚 Lições de Matemática Básica</Text>
        </TouchableOpacity>
      </View>
      
      <StatusBar style="auto" />
    </ScrollView>
  );
}

function AdditionTable() {
  return <MathTable operation="addition" color="#2196F3" title="Tabuada de Adição" />;
}

function SubtractionTable() {
  return <MathTable operation="subtraction" color="#F44336" title="Tabuada de Subtração" />;
}

function MultiplicationTable() {
  return <MathTable operation="multiplication" color="#FF9800" title="Tabuada de Multiplicação" />;
}

function DivisionTable() {
  return <MathTable operation="division" color="#9C27B0" title="Tabuada de Divisão" />;
}

function BasicMathLessons() {
  return <BasicMathLesson />;
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ 
            title: 'Início',
            headerStyle: { backgroundColor: '#4CAF50' },
            headerTintColor: '#fff'
          }} 
        />
        <Stack.Screen 
          name="AdditionTable" 
          component={AdditionTable} 
          options={{ 
            title: 'Adição',
            headerStyle: { backgroundColor: '#2196F3' },
            headerTintColor: '#fff'
          }} 
        />
        <Stack.Screen 
          name="SubtractionTable" 
          component={SubtractionTable} 
          options={{ 
            title: 'Subtração',
            headerStyle: { backgroundColor: '#F44336' },
            headerTintColor: '#fff'
          }} 
        />
        <Stack.Screen 
          name="MultiplicationTable" 
          component={MultiplicationTable} 
          options={{ 
            title: 'Multiplicação',
            headerStyle: { backgroundColor: '#FF9800' },
            headerTintColor: '#fff'
          }} 
        />
        <Stack.Screen 
          name="DivisionTable" 
          component={DivisionTable} 
          options={{ 
            title: 'Divisão',
            headerStyle: { backgroundColor: '#9C27B0' },
            headerTintColor: '#fff'
          }} 
        />
        <Stack.Screen 
          name="BasicMathLessons" 
          component={BasicMathLessons} 
          options={{ 
            title: 'Lições Básicas',
            headerStyle: { backgroundColor: '#4CAF50' },
            headerTintColor: '#fff'
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 30,
    alignItems: 'center'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center'
  },
  buttonsContainer: {
    padding: 20,
    gap: 15
  },
  button: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff'
  },
  additionButton: {
    backgroundColor: '#2196F3'
  },
  subtractionButton: {
    backgroundColor: '#F44336'
  },
  multiplicationButton: {
    backgroundColor: '#FF9800'
  },
  divisionButton: {
    backgroundColor: '#9C27B0'
  },
  lessonsButton: {
    backgroundColor: '#4CAF50'
  }
});