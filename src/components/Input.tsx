import React from 'react'
import { KeyboardTypeOptions, TextInput } from 'react-native'
import { stylesGlobal } from '../theme/appTheme'

interface Props{
  placeholder: string
  keyboardType: KeyboardTypeOptions
  handleChangeValue: (name: string, value: string) => void
  name: string
}

export const Input = (props: Props) => {

  const cambiarTexto = (value: string) => {
    props.handleChangeValue(props.name, value)
  }

  return (
    <TextInput
      placeholder={props.placeholder}
      keyboardType={props.keyboardType}
      onChangeText={cambiarTexto}
      style={stylesGlobal.input}
    />
  )
}