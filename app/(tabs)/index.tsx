import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Counter() {
  const [count, setCount] = useState(0);
  const router = useRouter();

  return (
    <View className="flex-1 justify-center items-center bg-gradient-to-b from-teal-100 to-teal-300">
      {/* Title */}
      <Text className="text-5xl font-extrabold mb-10 text-teal-900 drop-shadow-md">
        Counter
      </Text>

      {/* Count */}
      <View className="bg-white w-40 h-40 rounded-full justify-center items-center shadow-xl mb-10">
        <Text className="text-6xl font-bold text-teal-800">{count}</Text>
      </View>

      {/* Buttons */}
      <View className="flex-row justify-between w-64 mb-8 space-x-6">
        <TouchableOpacity
          className="flex-1 h-16 bg-red-500 rounded-xl justify-center items-center shadow-lg active:scale-95 transition-transform"
          onPress={() => setCount((prev) => prev - 1)}
        >
          <Text className="text-white text-3xl font-bold">-</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-1 h-16 bg-green-500 rounded-xl justify-center items-center shadow-lg active:scale-95 transition-transform"
          onPress={() => setCount((prev) => prev + 1)}
        >
          <Text className="text-white text-3xl font-bold">+</Text>
        </TouchableOpacity>
      </View>

      {/* Navigate Button */}
      <TouchableOpacity
        className="w-52 h-14 bg-teal-700 rounded-full justify-center items-center shadow-lg active:scale-95 transition-transform"
        onPress={() => router.push("/ali")}
      >
        <Text className="text-white text-xl font-semibold">Go to Ali</Text>
      </TouchableOpacity>
    </View>
  );
}
