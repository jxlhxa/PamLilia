import { Pressable, View, Text, StyleSheet } from 'react-native';
import LoginForm from '../components/LoginForm';

export default function Index() {
  function handleLogin(data: { email: string; senha: string }) {
    console.log('Login:', data);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>Entre com suas credenciais</Text>
      
      

      <LoginForm onSubmit={handleLogin} />
      
      <Text>Não tem uma conta? <Pressable onPress={() => console.log('Cadastro')}>
        <Text style={{ color: '#8350e2d7', marginBottom: 20, fontSize: 12, textAlign:'right'}}>
          Cadastre-se
        </Text>
      </Pressable>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',  
    padding: 20,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 5,
    color: '#8350e2d7'
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: 'gray',
  },
 
});