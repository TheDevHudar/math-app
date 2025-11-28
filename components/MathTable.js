import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const MathTable = ({ operation, color, title }) => {
  const [selectedNumber, setSelectedNumber] = useState(1);
  
  const operations = {
    addition: (a, b) => a + b,
    subtraction: (a, b) => a - b,
    multiplication: (a, b) => a * b,
    division: (a, b) => b === 0 ? 'N/A' : (a / b).toFixed(1)
  };
  
  const symbols = {
    addition: '+',
    subtraction: '-',
    multiplication: '×',
    division: '÷'
  };
  
  const generateTable = () => {
    const table = [];
    for (let i = 1; i <= 10; i++) {
      const result = operations[operation](selectedNumber, i);
      table.push({
        num1: selectedNumber,
        num2: i,
        result: result
      });
    }
    return table;
  };
  
  const renderNumberButtons = () => {
    const numbers = [];
    for (let i = 1; i <= 10; i++) {
      numbers.push(
        <TouchableOpacity
          key={i}
          style={[
            styles.numberButton,
            selectedNumber === i && { backgroundColor: color }
          ]}
          onPress={() => setSelectedNumber(i)}
        >
          <Text style={[
            styles.numberButtonText,
            selectedNumber === i && styles.selectedNumberText
          ]}>
            {i}
          </Text>
        </TouchableOpacity>
      );
    }
    return numbers;
  };
  
  const tableData = generateTable();
  
  return (
    <ScrollView style={styles.container}>
      <Text style={[styles.title, { color }]}>{title}</Text>
      
      <View style={styles.numberSelector}>
        <Text style={styles.selectorTitle}>Escolha um número:</Text>
        <View style={styles.numberButtonsContainer}>
          {renderNumberButtons()}
        </View>
      </View>
      
      <View style={styles.tableContainer}>
        <Text style={styles.tableTitle}>
          Tabuada do {selectedNumber}
        </Text>
        {tableData.map((item, index) => (
          <View key={index} style={styles.tableRow}>
            <Text style={styles.tableText}>
              {item.num1} {symbols[operation]} {item.num2} = {item.result}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333'
  },
  numberSelector: {
    marginBottom: 20
  },
  selectorTitle: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
    color: '#555'
  },
  numberButtonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10
  },
  numberButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5
  },
  numberButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  selectedNumberText: {
    color: '#fff'
  },
  tableContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  tableTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333'
  },
  tableRow: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  tableText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#444'
  }
});

export default MathTable;