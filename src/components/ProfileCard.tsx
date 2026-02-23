import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface IProfileCardProps {
    nome: string;
    cargo: string;
    foto: string;
}

export function ProfileCard({nome, cargo, foto}: IProfileCardProps) {
  return (
    <View
      style={styles.card}
    >
      {/* Foto */}
      <Image
        source={{ uri: foto }}
        // width={100}
        // height={100}
        style={styles.image}
      />

      <View style={styles.box}>
        {/* Nome */}
        <Text style={styles.nome}>{nome}</Text>

        {/* Cargo */}
        <Text style={styles.cargo}>{cargo}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#d18d6e",
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 10,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 20
  },

  image: {
    borderRadius: 1000,
    width: 60,
    height: 60
  },
  box: {},

  nome: {
    fontWeight: "600",
    fontSize: 20
  },

  cargo: {
    fontSize: 16,
    fontStyle: "italic"
  }
})