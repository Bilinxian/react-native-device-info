import type { CodegenTypes, TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

// Android / iOS 共用一份 Spec；JS 层按 supportedPlatforms 过滤，
// 平台不支持的方法在原生端为兜底实现，不会被实际调用
export interface Spec extends TurboModule {
  readonly getConstants: () => {
    appName: string;
    appVersion: string;
    brand: string;
    buildNumber: string;
    bundleId: string;
    deviceId: string;
    deviceType: string;
    isTablet: boolean;
    isLowRamDevice?: boolean; // Android only
    isDisplayZoomed?: boolean; // iOS only
    model: string;
    systemName: string;
    systemVersion: string;
  };

  getPowerState(): Promise<Object>;
  getPowerStateSync(): Object;
  getSupported32BitAbis(): Promise<Array<string>>;
  getSupported32BitAbisSync(): Array<string>;
  getSupported64BitAbis(): Promise<Array<string>>;
  getSupported64BitAbisSync(): Array<string>;
  getSupportedAbis(): Promise<Array<string>>;
  getSupportedAbisSync(): Array<string>;
  getSystemManufacturer(): Promise<string>;
  getSystemManufacturerSync(): string;

  getAndroidId(): Promise<string>;
  getAndroidIdSync(): string;
  getApiLevel(): Promise<number>;
  getApiLevelSync(): number;
  getAvailableLocationProviders(): Promise<Object>;
  getAvailableLocationProvidersSync(): Object;
  getBaseOs(): Promise<string>;
  getBaseOsSync(): string;
  getBatteryLevel(): Promise<number>;
  getBatteryLevelSync(): number;
  getBootloader(): Promise<string>;
  getBootloaderSync(): string;
  getBuildId(): Promise<string>;
  getBuildIdSync(): string;
  getCarrier(): Promise<string>;
  getCarrierSync(): string;
  getCodename(): Promise<string>;
  getCodenameSync(): string;
  getDevice(): Promise<string>;
  getDeviceName(): Promise<string>;
  getDeviceNameSync(): string;
  getDeviceSync(): string;
  getDeviceToken(): Promise<string>; // iOS only
  getDisplay(): Promise<string>;
  getDisplaySync(): string;
  getFingerprint(): Promise<string>;
  getFingerprintSync(): string;
  getFirstInstallTime(): Promise<number>;
  getFirstInstallTimeSync(): number;
  getFontScale(): Promise<number>;
  getFontScaleSync(): number;
  getFreeDiskStorage(storageType?: string): Promise<number>; // storageType 仅 iOS 使用
  getFreeDiskStorageOld(): Promise<number>;
  getFreeDiskStorageSync(storageType?: string): number;
  getFreeDiskStorageOldSync(): number;
  getHardware(): Promise<string>;
  getHardwareSync(): string;
  getHost(): Promise<string>;
  getHostSync(): string;
  getIncremental(): Promise<string>;
  getIncrementalSync(): string;
  getInstallerPackageName(): Promise<string>;
  getInstallerPackageNameSync(): string;
  getInstallReferrer(): Promise<string>;
  getInstallReferrerSync(): string;
  getInstanceId(): Promise<string>;
  getInstanceIdSync(): string;
  getIpAddress(): Promise<string>;
  getIpAddressSync(): string;
  getLastUpdateTime(): Promise<number>;
  getLastUpdateTimeSync(): number;
  getMacAddress(): Promise<string>;
  getMacAddressSync(): string;
  getMaxMemory(): Promise<number>;
  getMaxMemorySync(): number;
  getPreviewSdkInt(): Promise<string>;
  getPreviewSdkIntSync(): string; // Android 原实现返回字符串（含 "unknown"）
  getProduct(): Promise<string>;
  getProductSync(): string;
  getSecurityPatch(): Promise<string>;
  getSecurityPatchSync(): string;
  getSerialNumber(): Promise<string>;
  getSerialNumberSync(): string;
  getStartupTime(): Promise<number>;
  getStartupTimeSync(): number;
  getSystemAvailableFeatures(): Promise<Array<string>>;
  getSystemAvailableFeaturesSync(): Array<string>;
  getTags(): Promise<string>;
  getTagsSync(): string;
  getTotalDiskCapacity(): Promise<number>;
  getTotalDiskCapacityOld(): Promise<number>;
  getTotalDiskCapacitySync(): number;
  getTotalDiskCapacityOldSync(): number;
  getTotalMemory(): Promise<number>;
  getTotalMemorySync(): number;
  getType(): Promise<string>;
  getTypeSync(): string;
  getUniqueId(): Promise<string>;
  getUniqueIdSync(): string;
  getUsedMemory(): Promise<number>;
  getUsedMemorySync(): number;
  getUserAgent(): Promise<string>;
  getUserAgentSync(): string;
  getBrightness(): Promise<number>; // iOS only
  getBrightnessSync(): number; // iOS only
  hasGms(): Promise<boolean>;
  hasGmsSync(): boolean;
  hasHms(): Promise<boolean>;
  hasHmsSync(): boolean;
  hasSystemFeature(feature: string): Promise<boolean>;
  hasSystemFeatureSync(feature: string): boolean;
  isAirplaneMode(): Promise<boolean>;
  isAirplaneModeSync(): boolean;
  isBatteryCharging(): Promise<boolean>;
  isBatteryChargingSync(): boolean;
  isCameraPresent(): Promise<boolean>;
  isCameraPresentSync(): boolean;
  isEmulator(): Promise<boolean>;
  isEmulatorSync(): boolean;
  isHeadphonesConnected(): Promise<boolean>;
  isHeadphonesConnectedSync(): boolean;
  isWiredHeadphonesConnected(): Promise<boolean>;
  isWiredHeadphonesConnectedSync(): boolean;
  isBluetoothHeadphonesConnected(): Promise<boolean>;
  isBluetoothHeadphonesConnectedSync(): boolean;
  isLocationEnabled(): Promise<boolean>;
  isLocationEnabledSync(): boolean;
  isPinOrFingerprintSet(): Promise<boolean>;
  isPinOrFingerprintSetSync(): boolean;
  syncUniqueId(): Promise<string>; // iOS only
  getSupportedMediaTypeList(): Promise<Array<string>>;
  getSupportedMediaTypeListSync(): Array<string>;
  getAppSetId(): Promise<Object>;

  readonly onBatteryLevelDidChange: CodegenTypes.EventEmitter<number>;
  readonly onBatteryLevelIsLow: CodegenTypes.EventEmitter<number>;
  readonly onPowerStateDidChange: CodegenTypes.EventEmitter<Object>;
  readonly onHeadphoneConnectionDidChange: CodegenTypes.EventEmitter<boolean>;
  readonly onHeadphoneWiredConnectionDidChange: CodegenTypes.EventEmitter<boolean>;
  readonly onHeadphoneBluetoothConnectionDidChange: CodegenTypes.EventEmitter<boolean>;
  readonly onBrightnessDidChange: CodegenTypes.EventEmitter<number>; // iOS only
}

// web / windows / 鸿蒙无此 TurboModule，返回 null 由 nativeInterface 兜底
export default TurboModuleRegistry.get<Spec>('RNDeviceInfo');
