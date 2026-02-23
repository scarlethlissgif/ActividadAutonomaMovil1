import React, { ReactNode } from 'react'
import { useWindowDimensions, View } from 'react-native'
import { stylesGlobal } from '../theme/appTheme'

interface Props{
  children: ReactNode
}

export const Body = (props: Props) => {

  const window = useWindowDimensions()

  return (
    <View style={[stylesGlobal.containerBody, { height: window.height * 0.8 }]}>
      {props.children}
    </View>
  )
}