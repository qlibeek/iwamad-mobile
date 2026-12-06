import { Redirect } from 'expo-router'
import { useEffect, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useAuth } from '../src/context/AuthContext'
import { signOutUser } from '../src/lib/auth'
import { decodeTokenPayload } from '../src/lib/jwt'

export default function AccountScreen() {
  const { user, status } = useAuth()
  const [expiresIn, setExpiresIn] = useState<number | null>(null)

  useEffect(() => {
    if (!user) {
      setExpiresIn(null)
      return
    }

    user.getIdToken().then((token) => {
      const payload = decodeTokenPayload(token)
      setExpiresIn(
        Math.round(
          (payload.exp * 1000 - Date.now()) / 60000
        )
      )
    })
  }, [user])

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text>Checking sign-in</Text>
      </View>
    )
  }

  if (!user) {
    return <Redirect href="/login" />
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Signed in as {user.email}
      </Text>

      {expiresIn !== null && (
        <Text>
          Token expires in {expiresIn} min
        </Text>
      )}

      <Pressable
        style={styles.button}
        onPress={() => signOutUser()}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 24,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
})