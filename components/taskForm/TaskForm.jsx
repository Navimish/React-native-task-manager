import { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { styles } from "./TaskForm.styles";

export const TaskForm = ({ onAdd }) => {

  const [task, setTask] = useState("");

  const handleAdd = () => {

    if (task.trim() === "") return;

    onAdd(task);
    setTask("");
  };

  return (
    <View style={styles.form}>

      <TextInput
        style={styles.input}
        placeholder="Enter new task"
        value={task}
        onChangeText={setTask}
      />

      <Button
        title="Add Task"
        onPress={handleAdd}
      />

    </View>
  );
};