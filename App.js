import React, { useState } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import Contador from './componentes/Contador.js';
import Boton from './componentes/Boton.js';

export default function App() {
  const [count, setCount] = useState(0);

  const incrementar = () => setCount(count + 1);
  const reiniciar = () => setCount(0);

  return (
    <View style={styles.container}>
      <View style={styles.contenedorLogo}>
        <Image style={styles.imagen} source={require('./imagenes/logofreeCode.png')} />
      </View>
      <View style={styles.contenedorContador}>
        <Contador count={count} />
        <Boton texto="Clic" accion={incrementar} />
        <Boton texto="Reiniciar" accion={reiniciar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030033',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contenedorLogo: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  imagen: {
    width: 350,
    height: 150,
    resizeMode: 'contain',
  },
  contenedorContador: {
    flex: 3,
  },
});
