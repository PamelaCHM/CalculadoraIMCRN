// components/GenderSelector.tsx
import { Colors } from '@/constants/colors';
import { estilosGloables } from '@/styles/estilosGlobales';
import { View } from 'react-native';
import CalculadoraBoton from './Calculadora';
import ThemeText from './ThemeText';

interface Props {
  genero: string;
  onGeneroChange: (genero: 'masculino' | 'femenino') => void;
}

const GenderSelector = ({ genero, onGeneroChange }: Props) => {
  return (
    <View style={{ marginBottom: 20 }}>
      <ThemeText variant="h3" style={{ marginBottom: 8 }}>Género</ThemeText>
      <View style={estilosGloables.row}>
        <CalculadoraBoton
          label="Masculino"
          color={genero === 'masculino' ? Colors.blue : Colors.darkGray}
          onPress={() => onGeneroChange('masculino')}
        />
        <CalculadoraBoton
          label="Femenino"
          color={genero === 'femenino' ? Colors.blue : Colors.darkGray}
          onPress={() => onGeneroChange('femenino')}
        />
      </View>
    </View>
  );
};

export default GenderSelector;