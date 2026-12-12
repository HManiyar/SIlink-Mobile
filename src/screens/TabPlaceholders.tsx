import { PlaceholderScreen } from '../components/PlaceholderScreen';

export function DirectoryScreen() {
  return <PlaceholderScreen title="Directory" description="Search verified SIs by location, system type and OEM brand." />;
}

export function PostScreen() {
  return <PlaceholderScreen title="Post" description="Post a requirement for other SIs to respond to." />;
}

export function ConnectionsScreen() {
  return <PlaceholderScreen title="Connections" description="Requests you've received and sent, and your connected SIs." />;
}

export function ProfileScreen() {
  return <PlaceholderScreen title="Profile" description="Your company profile, certificates and settings." />;
}
