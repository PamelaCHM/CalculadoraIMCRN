import { IMCResult } from '@/hooks/useIMC';
import { estilosGloables } from '@/styles/estilosGlobales';
import { View } from 'react-native';
import ThemeText from './ThemeText';

interface Props {
  resultado: IMCResult | null;
}

const ResultadoIMC = ({ resultado }: Props) => {
  if (!resultado) return null;

  return (
    <View style={estilosGloables.resultContainer}>
      <ThemeText variant="h2">Tu IMC es:</ThemeText>
      <ThemeText variant="h1" style={{ color: resultado.color, marginVertical: 10 }}>
        {resultado.imc}
      </ThemeText>
      <ThemeText variant="h3" style={{ color: resultado.color }}>
        {resultado.categoria}
      </ThemeText>
    </View>
  );
};

export default ResultadoIMC;