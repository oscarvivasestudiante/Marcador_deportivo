import { StatusBar } from 'expo-status-bar'

import { useState } from 'react'
import { Text, View } from 'react-native'
import styles from './styles'
import FAB from './components/FAB'

export default function App() {
  // Puntos de cada equipo
  const [puntosRojo, setPuntosRojo] = useState(0)
  const [puntosAzul, setPuntosAzul] = useState(0)

  // Función para resetear ambos marcadores
  const resetear = () => {
    setPuntosRojo(0)
    setPuntosAzul(0)
  }

  return (
    <View style={styles.container}>
      <View style={styles.scoreRow}>
        <View style={[styles.teamBox, { backgroundColor: '#ffdddd' }]}> 
          <Text style={[styles.teamName, { color: 'red' }]}>Equipo Rojo</Text>
          <Text style={styles.score}>{puntosRojo}</Text>
        </View>
        <View style={[styles.teamBox, { backgroundColor: '#dde6ff' }]}> 
          <Text style={[styles.teamName, { color: 'blue' }]}>Equipo Azul</Text>
          <Text style={styles.score}>{puntosAzul}</Text>
        </View>
      </View>

      <View style={styles.sumButtonsRow}>
        <FAB
          label="+1"
          onPress={() => setPuntosRojo(puntosRojo + 1)}
          position="left"
        />
        <FAB
          label="+1"
          onPress={() => setPuntosAzul(puntosAzul + 1)}
          position="right"
        />
      </View>
      <View style={styles.resetContainer}>
        <FAB
          label="Reset"
          onPress={resetear}
          position="right"
        />
      </View>
      <StatusBar style="auto" />
    </View>
  )
}

