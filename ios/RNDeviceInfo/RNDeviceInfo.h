//
//  RNDeviceInfo.h
//  Learnium
//
//  Created by Rebecca Hughes on 03/08/2015.
//  Copyright © 2015 Learnium Limited. All rights reserved.
//

#import <UIKit/UIKit.h>
#import <AVFoundation/AVFoundation.h>
#import <sys/utsname.h>
#import <React/RCTLog.h>

// Spec 头文件为 ObjC++，仅在 C++ 编译单元中声明真实父类，纯 ObjC / Swift 引用时退化为 NSObject
#import <RNDeviceInfoSpec/RNDeviceInfoSpec.h>
@interface RNDeviceInfo : NativeRNDeviceInfoSpecBase <NativeRNDeviceInfoSpec>

@property (nonatomic) float lowBatteryThreshold;

@end
