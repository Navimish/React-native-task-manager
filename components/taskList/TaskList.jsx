import { FlatList } from "react-native";
import { TaskCard } from "../taskCard/TaskCard";
import { styles } from "./TaskList.styles";

export const TaskList = ({ taskList, onDelete }) => {

  return (
    <FlatList
      style={styles.list}
      data={taskList}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
        <TaskCard
          task={item}
          index={index}
          onDelete={onDelete}
        />
      )}
    />
  );
};