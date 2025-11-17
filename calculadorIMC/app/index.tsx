import CalculadoraBoton from '@/Components/Calculadora';
import GenderSelector from '@/Components/GenderSelector';
import InputField from '@/Components/InputField';
import ResultadoIMC from '@/Components/ResultadoIMC';
import ThemeText from '@/Components/ThemeText';
import { Colors } from '@/constants/colors';
import useIMC from '@/hooks/useIMC';
import { estilosGloables } from '@/styles/estilosGlobales';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

const IMC = () => {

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
        <KeyboardAvoidingView 
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView 
                contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
            >
                <View style={estilosGloables.imcContainer}>

                    {/* Formulario */}
                    <View style={{ flex: 1 }}>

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

                        {error ? (
                            <ThemeText style={estilosGloables.errorText}>
                                {error}
                            </ThemeText>
                        ) : null}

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
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default IMC;
