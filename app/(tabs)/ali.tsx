import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Ali = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ali Page</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e0f7fa",
  },
  text: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#00796b",
  },
});

export default Ali;
