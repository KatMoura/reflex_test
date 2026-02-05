import { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { styles } from './style/style';

export default function App() {
  const [status, setStatus] = useState('ESPERE');
  const [reactionTime, setReactionTime] = useState(null);
  const tempo_inicio = useRef(0);

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);

    const sub = Accelerometer.addListener(({ x, y, z }) => {
      const movimento = Math.abs(x) + Math.abs(y) + Math.abs(z);

      if (status === 'VAI' && movimento > 2.0) {
        const time = Date.now() - tempo_inicio.current;
        setReactionTime(time);
        setStatus('RESULTADO');
      }
    });

    return () => sub.remove();
  }, [status]);

  const startTest = () => {
    setReactionTime(null);
    setStatus('ESPERE');

    const delay = Math.random() * 3000 + 2000;

    setTimeout(() => {
      tempo_inicio.current = Date.now();
      setStatus('VAI');
    }, delay);
  };

  const getMensagem = () => {
    if (status === 'ESPERE') return 'Aguarde ficar VERDE';
    if (status === 'VAI') return 'SACUDA AGORA!';
    if (status === 'RESULTADO') return `Seu tempo: ${reactionTime} ms\nToque para tentar novamente`;
  };

  const getCor = () => {
    if (status === 'ESPERE') return '#e74c3c';
    if (status === 'VAI') return '#2ecc71';
    if (status === 'RESULTADO') return '#3498db';
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: getCor() }]}
      onPress={startTest}
      activeOpacity={0.9}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Teste de Reflexo</Text>
        <Text style={styles.message}>{getMensagem()}</Text>
      </View>
    </TouchableOpacity>
  );
}