// components/CalculadoraBoton.tsx
import { Colors } from '@/constants/colors';
import { estilosGloables } from '@/styles/estilosGlobales';
import * as Haptics from 'expo-haptics';
import { Pressable, Text } from 'react-native';

interface Props {
    label?: string;
    color?: string;
    doublesiza?: boolean;
    blackText?: boolean;
    onPress: () => void;
}

const CalculadoraBoton = ({
    label,
    color = Colors.darkGray,
    doublesiza = false,
    blackText = false,
    onPress }: Props) => {
    return (
        <Pressable
            style={({ pressed }) => ({
                ...estilosGloables.button,
                backgroundColor: color,
                opacity: pressed ? 0.6 : 1
            })}
            onPress={() => {
                Haptics.selectionAsync(),//me hace la vibración
                    onPress()
            }}
        >

            <Text
                style={{
                    ...estilosGloables.buttonText,
                    color: blackText ? 'black' : 'white',
                }}
            >
                {label}
            </Text>

        </Pressable>
    )
}

export default CalculadoraBoton;