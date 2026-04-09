import { Ionicons } from '@expo/vector-icons';
import { Switch, Text, TouchableOpacity, View } from 'react-native';
import useStyles from '../constants/styles';
import useSettings from '../hooks/useSettings';

export default function SettingsScreen() {
  const styles = useStyles();
  const { settings, updateSetting } = useSettings();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      {/* Notification Toggle */}
      <View style={styles.settingsItem}>
        <Ionicons name="notifications-outline" size={20} color={styles.title.color} />
        <Text style={styles.title}> Notification</Text>
        <Switch
          value={settings.notifications}
          onValueChange={(value) => updateSetting("notifications", value)}
        />
      </View>

      {/* Dark Mode Toggle */}
      <View style={styles.settingsItem}>
        <Ionicons name="moon-outline" size={20} color={styles.title.color} />
        <Text style={styles.title}> Dark Mode</Text>
        <Switch
          value={settings.darkMode}
          onValueChange={(value) => updateSetting("darkMode", value)}
        />
      </View>

      {/* Account Settings */}
      <View style={styles.settingsItem}>
        <Ionicons name="person-outline" size={20} color={styles.title.color} />
        <Text style={styles.title}> Account Settings</Text>
      </View>

      {/* About */}
      <View style={styles.settingsItem}>
        <Ionicons name="information-circle-outline" size={20} color={styles.title.color} />
        <Text style={styles.title}> About</Text>
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}
