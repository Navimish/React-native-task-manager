import React, { useState } from "react";
import { SafeAreaView, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { Header } from "./components/header/Header";
import { TaskForm } from "./components/taskForm/TaskForm";
import { TaskList } from "./components/taskList/TaskList";

export default function App() {

  const [taskList, setTaskList] = useState([]);

  const addTask = (task) => {
    setTaskList([...taskList, task]);
  };

  const deleteTask = (index) => {
    const updated = taskList.filter((_, i) => i !== index);
    setTaskList(updated);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>

        <Header />

        <View style={{ padding: 20 }}>
          <TaskForm onAdd={addTask} />
          <TaskList taskList={taskList} onDelete={deleteTask} />
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}