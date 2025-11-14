// hooks/useIMC.tsx
import { Colors } from '@/constants/colors';
import { useState } from 'react';

export interface IMCResult {
  imc: number;
  categoria: string;
  color: string;
}

const useIMC = () => {
  //Inicalizar estados
  const [peso, setPeso] = useState('');
  const [estatura, setEstatura] = useState('');
  const [genero, setGenero] = useState<'masculino' | 'femenino' | ''>('');
  const [resultado, setResultado] = useState<IMCResult | null>(null);
  const [error, setError] = useState('');

  const calcularIMC = () => {
    // Validaciones
    if (!peso || !estatura || !genero) {
      setError('Todos los campos son obligatorios');
      return;
    }

    const pesoNum = parseFloat(peso);
    const estaturaNum = parseFloat(estatura);

    if (isNaN(pesoNum) || isNaN(estaturaNum) || pesoNum <= 0 || estaturaNum <= 0) {
      setError('Peso y estatura deben ser números válidos mayores a 0');
      return;
    }

    if (estaturaNum > 3) {
      setError('La estatura debe estar en metros (ej: 1.75)');
      return;
    }

    setError('');
    
    // Calcular IMC
    const imc = pesoNum / (estaturaNum * estaturaNum);
    
    // Determinar categoría según género
    let categoria = '';
    let color = '';

    if (genero === 'masculino') {
      if (imc < 20) {
        categoria = 'Bajo peso';
        color = Colors.blue;
      } else if (imc >= 20 && imc < 25) {
        categoria = 'Normal';
        color = Colors.green;
      } else if (imc >= 25 && imc < 30) {
        categoria = 'Sobrepeso';
        color = Colors.orange;
      } else {
        categoria = 'Obesidad';
        color = Colors.red;
      }
    } else {
      if (imc < 19) {
        categoria = 'Bajo peso';
        color = Colors.blue;
      } else if (imc >= 19 && imc < 24) {
        categoria = 'Normal';
        color = Colors.green;
      } else if (imc >= 24 && imc < 29) {
        categoria = 'Sobrepeso';
        color = Colors.orange;
      } else {
        categoria = 'Obesidad';
        color = Colors.red;
      }
    }

    setResultado({
      imc: parseFloat(imc.toFixed(2)),
      categoria,
      color
    });
  };

  const limpiarCampos = () => {
    setPeso('');
    setEstatura('');
    setGenero('');
    setResultado(null);
    setError('');
  };

  return {
    // Estados
    peso,
    estatura,
    genero,
    resultado,
    error,
    
    // Setters
    setPeso,
    setEstatura,
    setGenero,
    
    // Métodos
    calcularIMC,
    limpiarCampos
  };
};

export default useIMC;