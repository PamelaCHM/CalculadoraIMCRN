
import CalculadoraBoton from '@/Components/Calculadora';
import GenderSelector from '@/Components/GenderSelector';
import InputField from '@/Components/InputField';
import ResultadoIMC from '@/Components/ResultadoIMC';
import ThemeText from '@/Components/ThemeText';
import { Colors } from '@/constants/colors';
import useIMC from '@/hooks/useIMC';
import { estilosGloables } from '@/styles/estilosGlobales';
import { View } from 'react-native';

const IMC = () => {
    //Todo lo qe se ocupa del IMC está en el hook useIMC
    const {
        peso,
        estatura,
        genero, 
        resultado,
        error,
        setPeso,
        setEstatura,
        setGenero,
        calcularIMC,
        limpiarCampos
    } = useIMC();

    return (
        <View style={estilosGloables.imcContainer}>
            
            {/* Formulario */}
            <View style={{ flex: 1, justifyContent: 'center' }}>
                <InputField
                    label="Peso (kg)"
                    value={peso}
                    onChangeText={setPeso}
                    placeholder="Ej: 70.5"
                    keyboardType="numeric"
                />
                
                <InputField
                    label="Estatura (m)"
                    value={estatura}
                    onChangeText={setEstatura}
                    placeholder="Ej: 1.75"
                    keyboardType="numeric"
                />
                
                <GenderSelector
                    genero={genero}
                    onGeneroChange={setGenero}
                />

                {/* Mensaje de error */}
                {error ? (
                    <ThemeText style={estilosGloables.errorText}>
                        {error}
                    </ThemeText>
                ) : null}

                {/* Resultado */}
                <ResultadoIMC resultado={resultado} />
            </View>

            {/* Botones */}
            <View style={estilosGloables.row}>
                <CalculadoraBoton
                    label="Limpiar"
                    color={Colors.textSecundary}
                    blackText
                    onPress={limpiarCampos}
                />
                <CalculadoraBoton
                    label="Calcular"
                    color={Colors.orange}
                    onPress={calcularIMC}
                />
            </View>
        </View>
    )
}

export default IMC;