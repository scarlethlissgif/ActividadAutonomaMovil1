import React from 'react'
import { Text, useWindowDimensions } from 'react-native'
import { stylesGlobal } from '../theme/appTheme'

interface Props{
  title: string
}

export const Title = (props: Props) => {

  const window = useWindowDimensions()

  return (
    <Text style={[stylesGlobal.title, { height: window.height * 0.05 }]}>
      {props.title}
    </Text>
  )
}