import Permissions, { RESULTS } from 'react-native-permissions';

export function checkPermission(permission) {
  return Permissions.check(permission)
}

export const requestPermission = async (permission) => {
  const granted = await Permissions.request(permission)

  return granted
}