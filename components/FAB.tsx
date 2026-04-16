import React from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'

interface Props {
  label: string
  position?: 'left' | 'right'
  onPress?: () => void
  onLongPress?: () => void
}

export default function FAB({
  label,
  onPress,
  onLongPress,
  position = 'right',
}: Props) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.floatingButton,
        position === 'right' ? styles.positionRight : styles.positionLeft,
        pressed ? { opacity: 0.7 } : { opacity: 1 },
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Text style={{ color: 'white', fontSize: 20 }}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    bottom: 40,
    backgroundColor: '#65668F',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#00ff15',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 40,
    elevation: 3,
  },
  positionRight: {
    right: 10,
  },
  positionLeft: {
    left: 10,
  },
})