import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router'
import { useRouter } from 'expo-router'

export default function App() {
  const [likes, setLikes] = useState(0)
  const router = useRouter()

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello, World!</Text>
      <Text style={styles.text}>Alibek Burakhanov</Text>

      <Text style={styles.likes}>Likes: {likes}</Text>

      <Pressable
        onPress={() => setLikes(likes + 1)}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>
      
      <Link href="/events" asChild>
        <Pressable style={styles.eventsButton}>
          <Text style={styles.eventsButtonText}>Events</Text>
        </Pressable>
      </Link>
      <Pressable
        onPress={() => router.push('/account')}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Account</Text>
      </Pressable>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 32,
  },
  likes: {
    fontSize: 24,
    marginTop: 20,
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    fontSize: 20,
  },
  eventsButton: {
    minHeight: 44,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  eventsButtonText: {
    fontSize: 20,
  },
})
