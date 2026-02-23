import React from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { stylesGlobal } from '../theme/appTheme'

interface Props{
  buttonText: string
  onPress: () => void
}

export const Button = (props: Props) => {
  return (
    <TouchableOpacity style={stylesGlobal.button} onPress={props.onPress}>
      <Text style={stylesGlobal.buttonText}>{props.buttonText}</Text>
    </TouchableOpacity>
  )
}