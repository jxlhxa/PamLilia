    import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
};

export default function Button({ title, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#8350e2d7',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 12,
    width: '100%'
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
  },
});