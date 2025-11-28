import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';

const BasicMathLesson = () => {
  const [currentLesson, setCurrentLesson] = useState(0);
  
  const lessons = [
    {
      title: "O que são Números?",
      content: "Números são símbolos que usamos para contar coisas!",
      example: "1, 2, 3, 4, 5...",
      color: "#4CAF50",
      icon: "🔢"
    },
    {
      title: "Adição (+)",
      content: "Adição é quando juntamos coisas!",
      example: "2 + 3 = 5 (Duas maçãs + Três maçãs = Cinco maçãs)",
      color: "#2196F3",
      icon: "➕"
    },
    {
      title: "Subtração (-)",
      content: "Subtração é quando tiramos coisas!",
      example: "5 - 2 = 3 (Cinco maçãs - Duas maçãs = Três maçãs)",
      color: "#F44336",
      icon: "➖"
    },
    {
      title: "Multiplicação (×)",
      content: "Multiplicação é adição rápida!",
      example: "3 × 4 = 12 (Três grupos de quatro = Doze)",
      color: "#FF9800",
      icon: "✖️"
    },
    {
      title: "Divisão (÷)",
      content: "Divisão é quando dividimos em partes iguais!",
      example: "12 ÷ 3 = 4 (Doze dividido por três = Quatro)",
      color: "#9C27B0",
      icon: "➗"
    }
  ];
  
  const nextLesson = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
    }
  };
  
  const prevLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1);
    }
  };
  
  const currentLessonData = lessons[currentLesson];
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.lessonContainer}>
        <View style={[styles.lessonHeader, { backgroundColor: currentLessonData.color }]}>
          <Text style={styles.lessonIcon}>{currentLessonData.icon}</Text>
          <Text style={styles.lessonTitle}>{currentLessonData.title}</Text>
        </View>
        
        <View style={styles.lessonContent}>
          <Text style={styles.lessonText}>{currentLessonData.content}</Text>
          <View style={styles.exampleContainer}>
            <Text style={styles.exampleTitle}>Exemplo:</Text>
            <Text style={styles.exampleText}>{currentLessonData.example}</Text>
          </View>
        </View>
        
        <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={[styles.navButton, currentLesson === 0 && styles.disabledButton]}
            onPress={prevLesson}
            disabled={currentLesson === 0}
          >
            <Text style={styles.navButtonText}>Anterior</Text>
          </TouchableOpacity>
          
          <Text style={styles.progressText}>
            {currentLesson + 1} de {lessons.length}
          </Text>
          
          <TouchableOpacity
            style={[styles.navButton, currentLesson === lessons.length - 1 && styles.disabledButton]}
            onPress={nextLesson}
            disabled={currentLesson === lessons.length - 1}
          >
            <Text style={styles.navButtonText}>Próximo</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  lessonContainer: {
    margin: 20,
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden'
  },
  lessonHeader: {
    padding: 20,
    alignItems: 'center',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15
  },
  lessonIcon: {
    fontSize: 40,
    marginBottom: 10
  },
  lessonTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center'
  },
  lessonContent: {
    padding: 20
  },
  lessonText: {
    fontSize: 18,
    lineHeight: 24,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20
  },
  exampleContainer: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50'
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5
  },
  exampleText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 20
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee'
  },
  navButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25
  },
  disabledButton: {
    backgroundColor: '#ccc'
  },
  navButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  progressText: {
    fontSize: 14,
    color: '#666'
  }
});

export default BasicMathLesson;