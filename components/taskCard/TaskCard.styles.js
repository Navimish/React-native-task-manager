import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  card: {
    backgroundColor: "#eee",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  text: {
    fontSize: 16
  },

  deleteBtn: {
    backgroundColor: "red",
    padding: 8,
    borderRadius: 5
  },

  deleteText: {
    color: "white"
  }

});