import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Body } from '../components/Body';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { stylesGlobal } from '../theme/appTheme';

interface DatosDivision {
  a: string;
  b: string;
}

export const Pantalla1Screen = () => {

  const [valores, setValores] = useState<DatosDivision>({
    a: '',
    b: '',
  });

  const [mensaje, setMensaje] = useState('');

  const cambiarValor = (name: string, value: string) => {
    setValores({ ...valores, [name]: value });
  };

  const dividirNumeros = () => {
    const a = Number(valores.a);
    const b = Number(valores.b);

    if (a === 0 && b === 0) {
      setMensaje('INDETERMINACIÓN');
      return;
    }

    if (b === 0) {
      setMensaje('NO EXISTE DIVISIÓN PARA CERO');
      return;
    }

    const resultado = a / b;
    setMensaje('Resultado: ' + resultado);
  };

  return (
    <View style={stylesGlobal.contenedor}>
      <Body>
        <Text style={stylesGlobal.text}>Pon los números para dividir</Text>

        <View style={stylesGlobal.inputContainer}>
          <Input
            placeholder="Número 1"
            keyboardType="number-pad"
            name="a"
            handleChangeValue={cambiarValor}
          />

          <Input
            placeholder="Número 2"
            keyboardType="number-pad"
            name="b"
            handleChangeValue={cambiarValor}
          />
        </View>

        <Button buttonText="Dividir" onPress={dividirNumeros} />

        <Text style={stylesGlobal.welcomeText}>{mensaje}</Text>
      </Body>
    </View>
  );
};