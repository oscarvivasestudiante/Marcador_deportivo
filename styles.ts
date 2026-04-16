import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Contenedor principal de la app
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  // Fila de los marcadores de ambos equipos
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 40,
  },
  // Caja de cada equipo rojo y azul
  teamBox: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 10,
    padding: 20,
    borderRadius: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  // Nombre del equipo
  teamName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  // Marcador dde los puntos
  score: {
    fontSize: 80,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  // Fila de botones para sumar puntos
  sumButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '100%',
    marginTop: 70, 
    marginBottom: 30,
  },
  // Contenedor del botón de borrar
  resetContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
});

export default styles;
