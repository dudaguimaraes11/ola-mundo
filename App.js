import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native'; 

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.estiloTexto}>Maria Eduarda</Text>
      <StatusBar style="auto" />
      <Image
      source={require('./assets/image.png')}
    style={{  
    width: 200,  
    height: 100,
    marginTop: 20, }}
    />
      <Image
      source={{ uri: 'https://i.pinimg.com/736x/ce/dd/e0/cedde0af69056e0b1e1e71b73de42402.jpg'}} 
       style={{  
    width: 200,  
    height: 120, 
    marginTop: 20, }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffc0c0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  estiloTexto: {
    color: 'Black',
    fontSize: 25,
    fontWeight: 'bold'
  },

});
