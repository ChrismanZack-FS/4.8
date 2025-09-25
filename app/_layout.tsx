import { ThemeProvider, useTheme } from "../hooks/useTheme";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import "../global.css"; // Import global styles for NativeWind

export const unstable_settings = {
	anchor: "(tabs)",
};

// Inner component that uses the theme
function RootLayoutInner() {
	const { theme } = useTheme();

	return (
		<>
			<Stack />
			<StatusBar style={theme.mode === "dark" ? "light" : "dark"} />
		</>
	);
}

export default function RootLayout() {
	return (
		<ThemeProvider>
			<RootLayoutInner />
		</ThemeProvider>
	);
}
