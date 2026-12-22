import type { EventSubscription } from 'react-native';
import { DeviceInfoNativeModule } from './privateTypes';
import NativeRNDeviceInfo from './NativeRNDeviceInfo';
import type { Spec } from './NativeRNDeviceInfo';

let RNDeviceInfo: DeviceInfoNativeModule | undefined;

if (NativeRNDeviceInfo) {
  // TurboModule 的常量只能通过 getConstants() 读取，这里代理成属性，兼容 RNDeviceInfo.deviceId 等旧写法
  const constants: Record<string, unknown> = NativeRNDeviceInfo.getConstants();
  RNDeviceInfo = (new Proxy(NativeRNDeviceInfo, {
    get(target, prop, receiver) {
      if (typeof prop === 'string' && prop in constants) {
        return constants[prop];
      }
      return Reflect.get(target, prop, receiver);
    },
  }) as unknown) as DeviceInfoNativeModule;
}

const eventEmitterMethods: Record<string, keyof Spec> = {
  RNDeviceInfo_batteryLevelDidChange: 'onBatteryLevelDidChange',
  RNDeviceInfo_batteryLevelIsLow: 'onBatteryLevelIsLow',
  RNDeviceInfo_powerStateDidChange: 'onPowerStateDidChange',
  RNDeviceInfo_headphoneConnectionDidChange: 'onHeadphoneConnectionDidChange',
  RNDeviceInfo_headphoneWiredConnectionDidChange: 'onHeadphoneWiredConnectionDidChange',
  RNDeviceInfo_headphoneBluetoothConnectionDidChange: 'onHeadphoneBluetoothConnectionDidChange',
  RNDeviceInfo_brightnessDidChange: 'onBrightnessDidChange',
};

// 保留按旧事件名订阅的接口，内部转到 TurboModule 的 EventEmitter
export const deviceInfoEmitter = {
  addListener(eventName: string, listener: (value: any) => void): EventSubscription {
    const method = eventEmitterMethods[eventName];
    return (NativeRNDeviceInfo?.[method] as (cb: (value: any) => void) => EventSubscription)(
      listener
    );
  },
};

export default RNDeviceInfo as DeviceInfoNativeModule;
