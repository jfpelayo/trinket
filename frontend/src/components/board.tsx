  import { PirataOne_400Regular, useFonts } from "@expo-google-fonts/pirata-one";
  import { useRef, useState } from "react";
  import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
  import TaskButton from "./taskButton";
import React from "react";

  type Props = {
    questName: string;
  };

  type Task = {
      id: string;
      label: string;
      done: boolean;
  }

  const wood = require('@/assets/images/woodbg.png');
    const [tasks, setTasks] = useState<Task[]>([]);
  export default function Board({ questName }: Props) {
    const [draft, setDraft] = useState('');
      // counter that survives re-renders, so every task gets its own id
      const nextId = useRef(0);
      // header falls back to the system font until this finishes loading
      useFonts({ PirataOne_400Regular });

      function addTask() {
          const label = draft.trim();
          if (label === '') return;
          const newTask: Task = {
            id: String(nextId.current++),
              label: label,
              done: false
          };
          setTasks((current) => [...current, newTask]);
          setDraft('');
      }

      function toggleTask(id: string) {
          setTasks((current) =>
              current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
        }

        return (
          <View style={styles.board}>
            <ImageBackground source={wood} style={styles.bg}>
            <Text style={styles.text}>Task Board</Text>
            {/* "handled" lets the add button work on the first tap while the keyboard is open */}
                  <ScrollView style={styles.list} keyboardShouldPersistTaps="handled">
                      {tasks.map((task) => (
                          <TaskButton
                              key={task.id}
                              label={task.label}
                              done={task.done}
                              onPress={() => toggleTask(task.id)}
                          />))}
                      <View style={styles.addRow}>
                          <TextInput
                              style={styles.input}
                              value={draft}
                              onChangeText={setDraft}
                              onSubmitEditing={addTask}
                              placeholder="new task..."
                              placeholderTextColor="#a8845a"
                              submitBehavior="submit"
                          />
                          <Pressable style={styles.addButton} onPress={addTask}>
                              <Text style={styles.addButtonText}>add task</Text>
                          </Pressable>
                      </View>
                  </ScrollView>
              </ImageBackground>
          </View>
      )
  }

  const styles = StyleSheet.create({
      board: {
          backgroundColor: '#e5b67d',
          flex: 1,
          borderRadius: 10,
          borderWidth: 5,
          borderColor: '#754a18'
      },
      addRow: {
          flexDirection: 'row',
          alignItems: 'center',
          // same width and centering as the task strips above it
          width: '85%',
          alignSelf: 'center',
          gap: 10
      },
      input: {
          flex: 1,
          // on web an input won't shrink below its default width without this,
          // which pushes the button out past the edge of the row
          minWidth: 0,
          backgroundColor: '#f8e6ac',
          borderRadius: 8,
          borderWidth: 2,
          borderColor: '#754a18',
          paddingHorizontal: 12,
          paddingVertical: 8,
          fontSize: 18,
          color: '#3d2508'
      },
      addButton: {
          backgroundColor: '#754a18',
          borderRadius: 8,
          paddingHorizontal: 16,
          paddingVertical: 10
      },
      addButtonText: {
          color: '#ffffff',
          fontSize: 18
      },
      text: {
          alignSelf: 'center',
          padding: 10,
          fontSize: 48,
          fontFamily: 'PirataOne_400Regular',
          color: '#3d2508',
          // faint light edge so the letters look carved into the wood
          textShadowColor: 'rgba(255, 226, 170, 0.6)',
          textShadowOffset: { width: 0, height: 1 },
          textShadowRadius: 1
      },
      bg: {
          overflow: 'hidden',
          padding: 20,
          flex: 1,
          width: '100%'
      },
      list: {
          flex: 1
      }
    })
