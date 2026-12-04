import { Device } from '@capacitor/device';
import type { AdminDevice } from '../interfaces';
import { supabase } from '@/boot/supabase';

// get device informations
async function get_device_info(fcm_token: string) {
  const info = await Device.getInfo();
  const device_id = await Device.getId();
  const device_identifier = device_id?.identifier;

  const admin_device: AdminDevice = {
    identifier: device_identifier,
    name: info.name ?? '',
    model: info.model,
    os: info.operatingSystem,
    os_version: info.osVersion,
    android_sdk_version: String(info.androidSDKVersion ?? ''),
    platform: info.platform,
    manufacturer: info.manufacturer,
    isVirtual: info.isVirtual,
    fcm_token: fcm_token,
  };
  return admin_device;
}
// check in database if a device with the same identifier is already there
async function check_if_device_is_in_db(device_identifier: string) {
  const { data, error } = await supabase
    .from('admindevice')
    .select('id')
    .eq('identifier', device_identifier)
    .limit(1);

  if (error) {
    console.error('Error SELECT :', error.message, error.code, error.details);
    throw new Error(error.message);
  } else {
    return data.length == 1;
  }
}

// si oui : mettre à jour le fcm
async function update_fcm_token(device_identifier: string, fcm_token: string) {
  const { error } = await supabase
    .from('admindevice')
    .update({ fcm_token: fcm_token })
    .eq('identifier', device_identifier);

  if (error) {
    console.error(
      'Error when trying to update the FCM of the stored device :',
      error.message,
      error.code,
      error.details,
    );
    throw new Error(error.message);
  }
}

// sinon  : ajouter le device avec le fcm
async function store_device_with_fcm(admin_device: AdminDevice) {
  const { error } = await supabase.from('admindevice').insert(admin_device);

  if (error) {
    console.error(
      'Error when trying to store device with FCM :',
      error.message,
      error.code,
      error.details,
    );
    throw new Error(error.message);
  }
}

async function device_register(fcm_token: string) {
  try {
    const admin_device = await get_device_info(fcm_token);
    const is_device_in_db = await check_if_device_is_in_db(admin_device.identifier);
    if (is_device_in_db) {
      await update_fcm_token(admin_device.identifier, admin_device.fcm_token);
    } else {
      await store_device_with_fcm(admin_device);
    }
  } catch (error) {
    console.error('Error When trying to register the device:', error);
    throw new Error("Erreur pendant l'enregistrement de l'appareil.", { cause: error });
  }
}

export { device_register };
