import { Stack } from "expo-router";
import { Image, Linking, ScrollView, Text, View } from "react-native";
import { Button, useTheme } from "react-native-paper";
import styles from "./AppStyles";
import userData from "./data.json";

export default function App() {
  const theme = useTheme();
  return (
    <>
    <Stack.Screen options={{ title: "User List"}} />

    <ScrollView>
      {userData.map((user, index) => (
        <View style={styles.container} key={index}>
          <View style={styles.card}>
            <Image source={{ uri: user.photo_url}} style={styles.avatar} />
            <View style={styles.textContainer}>
              <Text style={styles.boldText}>{user.name}</Text>
              <Text>{user.email}</Text>
              <Button icon="instagram" mode="outlined" onPress={() => Linking.openURL("https://instagram.com")}>Instagram</Button>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
    </>
  )
}

