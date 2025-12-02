import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Keyboard,
  ListRenderItem
} from "react-native";

interface NameItem {
  id: string;
  value: string;
}

export default function App() {
  // Gestion de l'input avec typage explicite
  const [name, setName] = useState<string>("");

  // Liste des prénoms stockée en local
  const [namesList, setNamesList] = useState<NameItem[]>([]);

  // Logique d'ajout d'un prénom
  const handleAddName = () => {
    // On ignore les entrées vides ou juste des espaces
    if (name.trim().length > 0) {
      setNamesList((currentList) => [
        ...currentList,
        // Utilisation de Date.now() pour générer un ID unique simple
        { id: Date.now().toString(), value: name.trim() }
      ]);

      // Reset du champ et fermeture du clavier pour une meilleure UX
      setName("");
      Keyboard.dismiss();
    }
  };

  // Fonction de rendu pour FlatList
  const renderItem: ListRenderItem<NameItem> = ({ item }) => (
    <View style={styles.listItem}>
      <Text style={styles.listItemText}>{item.value}</Text>
    </View>
  );

  return (
    // SafeAreaView est dépréciée donc View classique
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>Test Technique MIS GROUP</Text>

        {/* Zone de saisie et bouton */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Entrez un prénom"
            value={name}
            onChangeText={setName}
            // Permet de valider directement avec le bouton "Entrée" du clavier
            onSubmitEditing={handleAddName}
            returnKeyType="done"
          />

          {/* TouchableOpacity offre un meilleur feedback visuel natif qu'un simple Button */}
          <TouchableOpacity style={styles.button} onPress={handleAddName}>
            <Text style={styles.buttonText}>Ajouter</Text>
          </TouchableOpacity>
        </View>

        {/* Affichage de la liste */}
        <View style={styles.listContainer}>
          <Text style={styles.subtitle}>Liste des prénoms :</Text>

          {/* FlatList plutôt que .map() pour la performance */}
          <FlatList
            data={namesList}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Aucun prénom ajouté pour le moment.</Text>
            }
          />
        </View>
      </View>
    </View>
  );
}

// Styles StyleSheet (pas de librairie externe comme demandé)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 60, // Marge pour l'encoche
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 15,
    marginRight: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#f0f", // Petit clin d'œil à O'clock qui adore cette couleur 😉
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  listContainer: {
    flex: 1,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#555",
  },
  listItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    // Ombre portée subtile pour donner du relief
    // iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    // Android
    elevation: 2,
  },
  listItemText: {
    fontSize: 16,
    color: "#333",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 20,
    fontStyle: "italic",
  }
});