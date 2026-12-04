
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

type Tache = {
  id: number;
  titre: string;
  faite: boolean;
};

export default function App() {
const [saisie, setSaisie] = useState('');
const [message, setMessage] = useState('');

const [taches, setTaches] = useState<Tache[]>([
{ id: 1, titre: 'Lire le cours', faite: false },
{ id: 2, titre: 'Installer Expo', faite: true },
]);

function ajouter() {
  const titre = saisie.trim();
if (titre.length === 0) {
setMessage('Saisissez une tâche avant de valider.');
    return;
}

setTaches((avant) => {
const id =
avant.reduce((max, t) => Math.max(max, t.id), 0) + 1;
return [...avant, { id, titre, faite: false }];
});

setSaisie('');
setMessage('Tâche ajoutée.');
  }

function changer(id: number) {
setTaches((avant) =>
avant.map((t) =>
t.id === id ? { ...t, faite: !t.faite } : t
));

setMessage('Statut mis à jour.');
}

function supprimer(id: number) {
setTaches((avant) =>
avant.filter((t) => t.id !== id)
);

setMessage('Tâche supprimée.');
}

const restantes = taches.filter((t) => !t.faite).length;

return (
<View style={styles.container}>

<Text style={styles.titre}>CampusTasks+</Text>

      <TextInput
        style={styles.champ}
        value={saisie}
        onChangeText={setSaisie}
        placeholder="Ex. : Réviser JSX"
      />

      <TouchableOpacity
        style={styles.bouton}
        onPress={ajouter}
      >
        <Text style={styles.boutonTexte}>
          Ajouter la tâche
        </Text>
      </TouchableOpacity>

      <Text style={styles.message}>
        {message}
      </Text>

      <Text style={styles.compteur}>
        Tâches restantes : {restantes} / {taches.length}
      </Text>

      <FlatList
        data={taches}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.carte}>

            <Text style={styles.nom}>
              {item.titre}
            </Text>

            <Text style={item.faite ? styles.terminee : styles.afaire}>
              {item.faite ? 'Terminée' : 'À faire'}
            </Text>

            <TouchableOpacity
              onPress={() => changer(item.id)}
            >
              <Text style={styles.action}>
                Changer
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => supprimer(item.id)}
            >
              <Text style={styles.supprimer}>
                Supprimer
              </Text>
            </TouchableOpacity>

          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vide}>
            Aucune tâche disponible.
          </Text>
        }
      />

    </View>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 20,
    paddingTop: 60,
  },

  titre: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2563EB',
  },

  champ: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#DDD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },

  bouton: {
    backgroundColor: '#2a8b03',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  boutonTexte: {
    color: 'white',
    fontWeight: 'bold',
  },

  message: {
    marginTop: 10,
    color: '#ec0d20',
  },

  compteur: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 15,
  },

  carte: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    gap: 8,
  },

  nom: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  terminee: {
    color: 'green',
  },

  afaire: {
    color: 'orange',
  },

  action: {
    color: '#2563EB',
    fontWeight: 'bold',
  },

  supprimer: {
    color: 'red',
    fontWeight: 'bold',
  },

  vide: {
    textAlign: 'center',
    marginTop: 20,
  },

});