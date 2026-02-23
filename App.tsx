import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, Text, View } from 'react-native';

// import ArrozDoce from './src/components/ProfileCard';
import { ProfileCard } from './src/components/ProfileCard';

export default function App() {
  return (
    <View
      style={styles.container}
    >
      <ProfileCard
        nome="Luz Barros Gouveia"
        cargo="Desenvolvedor Mobile"
        foto="https://github.com/LuzBGouveia.png"
      />

      <ProfileCard
        nome="Enzo Okuizumi"
        cargo="Desenvolvedor Mobile"
        foto="https://github.com/EnzoOkuizumiFiap.png"
      />

      <ProfileCard
        nome="Milton Marcelino"
        cargo="Desenvolvedor Mobile"
        foto="https://github.com/MiltonMarcelino.png"
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    gap: 20
  },


});
