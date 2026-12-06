import AsyncStorage from '@react-native-async-storage/async-storage'

// Firebase RN persistence exists at runtime, but may be missing from the TypeScript typings.
// @ts-expect-error
import { getReactNativePersistence } from 'firebase/auth'

export const persistence = getReactNativePersistence(AsyncStorage)