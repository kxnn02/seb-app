import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { useUserStore } from '../store/useUserStore';

export default function RoleSelectionScreen({ navigation }: any) {
  const { roles, addRole, removeRole, setOnboarded } = useUserStore();

  const isOrgMember = roles.includes('org_member');

  const toggleOrgMember = (value: boolean) => {
    if (value) {
      addRole('org_member');
    } else {
      removeRole('org_member');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.mascotPlaceholder}>
        <Text style={styles.mascotIcon}>🦌</Text>
      </View>
      <Text style={styles.title}>Welcome to Seb App!</Text>
      <Text style={styles.subtitle}>Your profile is set to: Student</Text>

      <View style={styles.optionRow}>
        <Text style={styles.optionText}>Are you an Organization Member?</Text>
        <Switch value={isOrgMember} onValueChange={toggleOrgMember} />
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => {
          setOnboarded(true);
          navigation.navigate('Home');
        }}
      >
        <Text style={styles.buttonText}>Confirm Identity</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  mascotPlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  mascotIcon: { fontSize: 50 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 18, marginBottom: 30, color: '#555' },
  optionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: 20, backgroundColor: '#fff', borderRadius: 10, marginBottom: 20 },
  optionText: { fontSize: 16 },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
