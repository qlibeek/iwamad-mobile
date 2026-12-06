import { useEffect, useState } from 'react'
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { sendMessage } from '../lib/chat'
import { useChat } from '../hooks/useChat'
import { askNotificationPermission } from '../lib/notifications'
import { useRouter } from 'expo-router'
import { useAuth } from '../context/AuthContext'

type ChatPanelProps = {
  eventId: number
  eventTitle: string
}

export default function ChatPanel({
  eventId,
  eventTitle,
}: ChatPanelProps) {
  const { messages, status } = useChat(eventId, eventTitle)
  const [text, setText] = useState('')

  useEffect(() => {
  askNotificationPermission()
  }, [])

  const handleSend = () => {
    const trimmed = text.trim()

    if (!trimmed) {
      return
    }

    sendMessage(eventId, trimmed)
    setText('')
  }
  const router = useRouter()
  const { user } = useAuth()
  const newestFirst = [...messages].reverse()

 return (
  <View style={styles.container}>
    <Text style={styles.heading}>Live chat</Text>

    {user ? (
      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Write a message"
          maxLength={200}
          style={styles.input}
        />

        <Pressable
          onPress={handleSend}
          disabled={text.trim().length === 0}
          style={({ pressed }) => [
            styles.sendButton,
            text.trim().length === 0 && styles.sendButtonDisabled,
            pressed && styles.sendButtonPressed,
          ]}
        >
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    ) : (
      <Pressable
        onPress={() => router.push('/login')}
        style={styles.sendButton}
      >
        <Text style={styles.sendText}>Sign in to chat</Text>
      </Pressable>
    )}

      <ScrollView
        style={styles.messages}
        keyboardShouldPersistTaps="handled"
      >
        {status === 'connecting' && (
          <Text>Connecting</Text>
        )}

        {status === 'error' && (
          <Text>Chat unavailable</Text>
        )}

        {status === 'live' && messages.length === 0 && (
          <Text>No messages yet</Text>
        )}

        {status === 'live' &&
          newestFirst.map((message) => (
            <Text key={message.id} style={styles.message}>
              {message.author}: {message.text}
            </Text>
          ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#cccccc',
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  sendButton: {
    minHeight: 44,
    paddingHorizontal: 18,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222222',
    borderRadius: 6,
  },
  sendButtonDisabled: {
    opacity: 0.4,
  },
  sendButtonPressed: {
    opacity: 0.7,
  },
  sendText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  messages: {
    marginTop: 12,
    maxHeight: 220,
  },
  message: {
    paddingVertical: 6,
  },
})