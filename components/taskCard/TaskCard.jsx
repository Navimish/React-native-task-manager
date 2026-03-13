import { View, Text, Pressable } from "react-native";
import { styles } from "./TaskCard.styles";

export const TaskCard = ({ task, index, onDelete }) => {

  return (
    <View style={styles.card}>

      <Text style={styles.text}>
        {task}
      </Text>

      <Pressable
        style={styles.deleteBtn}
        onPress={() => onDelete(index)}
      >
        <Text style={styles.deleteText}>
          Delete
        </Text>
      </Pressable>

    </View>
  );
};