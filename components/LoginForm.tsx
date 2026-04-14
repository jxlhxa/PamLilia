import { View, StyleSheet, Pressable, Text } from 'react-native';
import { useState } from 'react';

import Input from './input';
import Button from './Button';

type Props = {
  onSubmit: (data: { email: string; senha: string }) => void;
};

export default function LoginForm({ onSubmit }: Props) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function handleLogin() {
    onSubmit({ email, senha });
  }
  function handleGoogleLogin() {
    console.log('Login com Google');
  }

  return (
    <View style={styles.container}>
      <Input 
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <Input
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Pressable onPress={() => console.log('Recuperar senha')}>
  <Text style={{ color: '#8350e2d7', marginBottom: 20, fontSize: 12, textAlign:'right'}}>
    Esqueci minha senha
  </Text>
</Pressable>

      <Button title="Entrar" onPress={handleLogin} />

      <Button
      title="Continuar com o Google" onPress={handleGoogleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    maxWidth: 195, 
  alignSelf: 'center'
  }
});