// components/ThemeText.tsx
import { Colors } from '@/constants/colors';
import { estilosGloables } from '@/styles/estilosGlobales';
import { Text } from 'react-native';

interface Props {
  variant?: 'h1' | 'h2' | 'h3' | 'body';
  children: React.ReactNode;
  style?: any;
}

const ThemeText = ({ variant = 'body', children, style }: Props) => {
  const getStyle = () => {
    switch (variant) {
      case 'h1':
        return estilosGloables.mainResult;
      case 'h2':
        return estilosGloables.subResult;
      case 'h3':
        return { fontSize: 24, color: Colors.textPrimary, fontWeight: '400' };
      default:
        return { fontSize: 16, color: Colors.textPrimary, fontWeight: '300' };
    }
  };

  return <Text style={[getStyle(), style]}>{children}</Text>;
};

export default ThemeText; 