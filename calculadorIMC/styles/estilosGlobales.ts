
import { Colors } from "@/constants/colors"
import { StyleSheet } from "react-native"

export const estilosGloables = StyleSheet.create({
    background: {
        backgroundColor: Colors.background,
        flex: 1
    },
    calculatorContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        paddingBottom: 40,
    },
    imcContainer: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    mainResult: {
        color: Colors.textPrimary,
        fontSize: 70,
        textAlign: 'right',
        fontWeight: '400',
    },
    subResult: {
        color: Colors.textSecundary,
        fontSize: 40,
        textAlign: 'right',
        fontWeight: '300',
    },
    /*Filas para los botones*/
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 18,
        paddingHorizontal: 10,
    },
    button: {
        height: 120,
        width: 115,
        backgroundColor: Colors.darkGray,
        borderRadius: 100,
        justifyContent: 'center',
        marginHorizontal: 10,
    },
    buttonText: {
        textAlign: 'center',
        padding: 5,
        fontSize: 20,
        color: Colors.textPrimary,
        fontWeight: '300',
    },
    input: {
        backgroundColor: Colors.darkGray,
        color: Colors.textPrimary,
        fontSize: 20,
        padding: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: Colors.lightGray,
    },
    resultContainer: {
        alignItems: 'center',
        marginVertical: 30,
        padding: 20,
        backgroundColor: Colors.darkGray,
        borderRadius: 15,
    },
    errorText: {
        color: Colors.red,
        fontSize: 16,
        textAlign: 'center',
        marginVertical: 10,
    }
})