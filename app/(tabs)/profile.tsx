import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 18 }}>Profile Screen</Text>
        <Text style={{ marginTop: 8 }}>Theme toggle will come here</Text>
      </View>
    </SafeAreaView>
  );
}

