// import { ThemedText } from '@/components/ThemedText';
// import notifee from '@notifee/react-native';
// import React, { useState } from 'react';
// import { Button, StyleSheet, TextInput, View } from 'react-native';

// export default function QuizScreen({ navigation }: any) {
//   const [a, b] = [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)];
//   const [answer, setAnswer] = useState('');

//   const correct = a + b;

//   const handleSubmit = async () => {
//     if (parseInt(answer) === correct) {
//       await notifee.stopForegroundService(); // stops alarm sound
//       await notifee.cancelAllNotifications();
//       navigation.navigate('Home');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <ThemedText style={styles.text}>{a} + {b} = ?</ThemedText>
//       <TextInput
//         style={styles.input}
//         keyboardType="numeric"
//         value={answer}
//         onChangeText={setAnswer}
//       />
//       <Button title="Submit" onPress={handleSubmit} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "white" },
//   text: { fontSize: 28, marginBottom: 20 },
//   input: { borderWidth: 1, padding: 10, width: 100, textAlign: "center", fontSize: 20 }
// });
