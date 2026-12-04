import React, { useEffect, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import PhoneFrame from '@/components/phone-frame';
import { Link } from 'expo-router';

type Message = { role: 'user' | 'assistant'; text: string; created_at?: string };
const base = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');
const explain = (e: unknown) => e instanceof Error ? e.message : 'Something went wrong.';

async function api<T>(path: string, token: string, body?: object): Promise<T> {
  if (!base) throw new Error('Set EXPO_PUBLIC_API_URL in frontend/.env.');
  const response = await fetch(`${base}/api/v1${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(typeof data.detail === 'string' ? data.detail : 'Request failed.');
  return data as T;
}

export default function ChatScreen() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!supabase) { setReady(true); return; }
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) { setSession(data.session); setReady(true); }
    }).catch(e => { if (active) { setError(explain(e)); setReady(true); } });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, next) => {
      if (active) { setSession(next); setReady(true); }
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);
  useEffect(() => {
    if (!session) { setMessages([]); return; }
    let active = true;
    api<Message[]>('/chat/history', session.access_token).then(history => {
      if (active) setMessages(history);
    }).catch(e => { if (active) setError(explain(e)); });
    return () => { active = false; };
  }, [session?.user.id]);

  async function signIn(create: boolean) {
    if (!supabase || busy) return;
    setBusy(true); setError('');
    try {
      const credentials = { email: email.trim(), password };
      const result = create ? await supabase.auth.signUp(credentials) : await supabase.auth.signInWithPassword(credentials);
      if (result.error) throw result.error;
      if (create && !result.data.session) setError('Check your email to confirm your account, then sign in.');
      setPassword('');
    } catch (e) { setError(explain(e)); } finally { setBusy(false); }
  }
  async function send() {
    if (!session || busy || !message.trim()) return;
    const text = message.trim();
    setBusy(true); setError('');
    try {
      const { reply } = await api<{ reply: string }>('/chat', session.access_token, { message: text });
      setMessages(items => [...items, { role: 'user', text }, { role: 'assistant', text: reply }]);
      setMessage('');
    } catch (e) { setError(explain(e)); } finally { setBusy(false); }
  }
  return <PhoneFrame><KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <Link href="/maintabs/chat" style={styles.caption}>← Back to chat</Link>
    <Text style={styles.title}>Trinket · Study coach 🌴</Text>
    <Text style={styles.caption}>One tiny step at a time.</Text>
    {!ready ? <ActivityIndicator /> : !supabase ?
      <Text style={styles.error}>Add Supabase public settings to frontend/.env.</Text> : !session ?
      <View style={styles.form}>
        <TextInput accessibilityLabel="Email" placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={styles.input} />
        <TextInput accessibilityLabel="Password" placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
        <Pressable style={styles.button} disabled={busy} onPress={() => void signIn(false)}><Text>Sign in</Text></Pressable>
        <Pressable style={styles.button} disabled={busy} onPress={() => void signIn(true)}><Text>Create account</Text></Pressable>
        <Text style={styles.caption}>Messages and relevant goals are sent to Groq to generate replies. Chat history is saved to your Supabase account.</Text>
      </View> : <>
        <Pressable onPress={() => void supabase?.auth.signOut()}><Text style={styles.caption}>Sign out</Text></Pressable>
        <ScrollView style={styles.history} contentContainerStyle={styles.historyContent}>
          {messages.map((item, index) => <View key={index} style={[styles.bubble, item.role === 'user' && styles.user]}>
            <Text style={styles.label}>{item.role === 'user' ? 'You' : 'Trinket'}</Text>
            <Text selectable>{item.text}</Text>
          </View>)}
          {busy && <ActivityIndicator />}
        </ScrollView>
        <View style={styles.composer}>
          <TextInput accessibilityLabel="Message" placeholder="What feels hard to start?" value={message} onChangeText={setMessage} multiline maxLength={2000} style={[styles.input, styles.entry]} />
          <Pressable style={styles.button} disabled={busy || !message.trim()} onPress={() => void send()}><Text>Send</Text></Pressable>
        </View>
      </>}
    {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
  </KeyboardAvoidingView></PhoneFrame>;
}
const styles = StyleSheet.create({
  page: { flex: 1, padding: 20, backgroundColor: '#f8f5ea' }, title: { fontSize: 24, fontWeight: '700', color: '#254c3c' },
  caption: { color: '#637269', marginVertical: 8 }, form: { gap: 12, marginTop: 20 },
  input: { padding: 12, borderWidth: 1, borderColor: '#b8c8b6', borderRadius: 12, backgroundColor: 'white' },
  button: { padding: 14, borderRadius: 12, backgroundColor: '#dce8d5', alignItems: 'center' },
  history: { flex: 1 }, historyContent: { gap: 12, paddingVertical: 16 },
  bubble: { padding: 14, backgroundColor: 'white', borderRadius: 16, maxWidth: '90%', alignSelf: 'flex-start' },
  user: { backgroundColor: '#dce8d5', alignSelf: 'flex-end' }, label: { fontWeight: '700', color: '#557364', marginBottom: 4 },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 8 }, entry: { flex: 1 },
  error: { color: '#943d35', padding: 10 },
});
