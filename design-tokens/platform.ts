import { Platform } from "react-native";

export const breakpoints = {
	sm: 640,
	md: 768,
	lg: 1024,
	xl: 1280,
	"2xl": 1536,
};

// Platform-specific shadows
export const shadows = {
	sm: Platform.select({
		ios: {
			shadowColor: "#000",
			shadowOffset: { width: 0, height: 1 },
			shadowOpacity: 0.05,
			shadowRadius: 2,
		},
		android: {
			elevation: 2,
		},
		web: {
			boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
		},
		default: {
			shadowColor: "#000",
			shadowOffset: { width: 0, height: 1 },
			shadowOpacity: 0.05,
			shadowRadius: 2,
		},
	})!,
	md: Platform.select({
		ios: {
			shadowColor: "#000",
			shadowOffset: { width: 0, height: 4 },
			shadowOpacity: 0.1,
			shadowRadius: 6,
		},
		android: {
			elevation: 4,
		},
		web: {
			boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
		},
		default: {
			shadowColor: "#000",
			shadowOffset: { width: 0, height: 4 },
			shadowOpacity: 0.1,
			shadowRadius: 6,
		},
	})!,
	lg: Platform.select({
		ios: {
			shadowColor: "#000",
			shadowOffset: { width: 0, height: 10 },
			shadowOpacity: 0.15,
			shadowRadius: 15,
		},
		android: {
			elevation: 8,
		},
		web: {
			boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
		},
		default: {
			shadowColor: "#000",
			shadowOffset: { width: 0, height: 10 },
			shadowOpacity: 0.15,
			shadowRadius: 15,
		},
	})!,
};

// Platform-specific adaptations
export const platformAdaptations = {
	touchTargets: {
		minimum: Platform.select({
			ios: 44,
			android: 48,
			web: 44,
			default: 44,
		})!,
	},
	animations: {
		duration: Platform.select({
			ios: 300,
			android: 250,
			web: 200,
			default: 250,
		})!,
		easing: Platform.select({
			ios: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
			android: "cubic-bezier(0.4, 0.0, 0.2, 1)",
			web: "cubic-bezier(0.4, 0.0, 0.2, 1)",
			default: "ease-out",
		})!,
	},
	interactions: {
		hapticFeedback: Platform.OS !== "web",
		hoverStates: Platform.OS === "web",
		contextMenus: Platform.OS === "web",
		swipeGestures: Platform.OS !== "web",
	},
};
