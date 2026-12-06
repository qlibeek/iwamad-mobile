import { useState } from 'react'
import {
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { useRouter } from 'expo-router'
import { FirebaseError } from 'firebase/app'
import { signIn, signUp, authErrorMessage } from '../src/lib/auth'

export default function LoginScreen() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(action: typeof signIn) {
    setError('')
    setBusy(true)

    try {
      await action(email, password)

      if (router.canGoBack()) {
        router.back()
      } else {
        router.replace('/account')
      }
    } catch (e) {
      setError(
        authErrorMessage(
          e instanceof FirebaseError ? e.code : ''
        )
      )
    } finally {
      setBusy(false)
    }
  }

  async function createAccount() {
    setError('')
    setBusy(true)

    try {
      await signUp(email, password)

      if (router.canGoBack()) {
        router.back()
      } else {
        router.replace('/account')
      }
    } catch (e) {
      setError(
        authErrorMessage(
          e instanceof FirebaseError ? e.code : ''
        )
      )
    } finally {
      setBusy(false)
    }
  }

  return Platform.OS === 'web' ? (
  <View style={styles.container}>
    <Text style={styles.title}>Sign in</Text>

    <TextInput
      placeholder="Email"
      autoCapitalize="none"
      keyboardType="email-address"
      value={email}
      onChangeText={setEmail}
      style={styles.input}
    />

    <TextInput
      placeholder="Password"
      secureTextEntry
      value={password}
      onChangeText={setPassword}
      style={styles.input}
    />

    {error ? (
      <Text style={styles.error}>{error}</Text>
    ) : null}

    <Pressable
      style={styles.button}
      disabled={busy}
      onPress={() => submit(signIn)}
    >
      <Text style={styles.buttonText}>Sign in</Text>
    </Pressable>

    <Pressable
      style={styles.button}
      disabled={busy}
      onPress={createAccount}
    >
      <Text style={styles.buttonText}>Create account</Text>
    </Pressable>
  </View>
) : (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View style={styles.container}>
      <Text style={styles.title}>Sign in</Text>

      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}

      <Pressable
        style={styles.button}
        disabled={busy}
        onPress={() => submit(signIn)}
      >
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        disabled={busy}
        onPress={createAccount}
      >
        <Text style={styles.buttonText}>Create account</Text>
      </Pressable>
    </View>
  </TouchableWithoutFeedback>
)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },

  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    paddingHorizontal: 12,
  },

  button: {
    minHeight: 44,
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

  error: {
    color: 'red',
  },
})