
import { Colors } from '@/constants/colors';
import { estilosGloables } from '@/styles/estilosGlobales';
import { TextInput, View } from 'react-native';
import ThemeText from './ThemeText';

interface Props {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  keyboardType?: 'default' | 'numeric' | 'email-address';
}

const InputField = ({ 
  label, 
  value, 
  onChangeText, 
  placeholder, 
  keyboardType = 'default' 
}: Props) => {
  return (
    <View style={{ marginBottom: 20 }}>
      <ThemeText variant="h3" style={{ marginBottom: 8 }}>{label}</ThemeText>
      <TextInput
        style={estilosGloables.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.textSecundary}
        keyboardType={keyboardType}
      />
    </View>
  );
};

export default InputField;