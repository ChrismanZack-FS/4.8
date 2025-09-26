import { useEffect, useState } from "react";
import { Dimensions, Platform } from "react-native";

export type PlatformType = "ios" | "android" | "web" | "native";
export type DeviceType = "phone" | "tablet" | "desktop";

interface PlatformInfo {
	// Platform detection
	platform: PlatformType;
	isIOS: boolean;
	isAndroid: boolean;
	isWeb: boolean;
	isNative: boolean;

	// Device type detection
	deviceType: DeviceType;
	isPhone: boolean;
	isTablet: boolean;
	isDesktop: boolean;

	// Screen dimensions
	screenWidth: number;
	screenHeight: number;

	// Platform-specific utilities
	isSmallScreen: boolean;
	supportsHaptics: boolean;
}

export const usePlatform = (): PlatformInfo => {
	const [dimensions, setDimensions] = useState(() => {
		const { width, height } = Dimensions.get("window");
		return { width, height };
	});

	useEffect(() => {
		const subscription = Dimensions.addEventListener("change", ({ window }) => {
			setDimensions({ width: window.width, height: window.height });
		});

		return () => subscription?.remove();
	}, []);

	// Platform detection
	const platform = Platform.OS as PlatformType;
	const isIOS = platform === "ios";
	const isAndroid = platform === "android";
	const isWeb = platform === "web";
	const isNative = isIOS || isAndroid;

	// Device type detection based on screen width
	const getDeviceType = (): DeviceType => {
		const { width } = dimensions;

		if (isWeb) {
			// Web breakpoints
			if (width >= 1024) return "desktop";
			if (width >= 768) return "tablet";
			return "phone";
		}

		// Native device detection
		if (isNative) {
			// iPad detection for iOS
			if (isIOS && width >= 768) return "tablet";
			// Android tablet detection
			if (isAndroid && width >= 600) return "tablet";
			return "phone";
		}

		return "phone";
	};

	const deviceType = getDeviceType();
	const isPhone = deviceType === "phone";
	const isTablet = deviceType === "tablet";
	const isDesktop = deviceType === "desktop";

	// Screen size utilities
	const isSmallScreen = dimensions.width < 375;

	// Platform capabilities
	const supportsHaptics = isNative;

	return {
		// Platform detection
		platform,
		isIOS,
		isAndroid,
		isWeb,
		isNative,

		// Device type detection
		deviceType,
		isPhone,
		isTablet,
		isDesktop,

		// Screen dimensions
		screenWidth: dimensions.width,
		screenHeight: dimensions.height,

		// Platform-specific utilities
		isSmallScreen,
		supportsHaptics,
	};
};
