import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavBar, NavItem } from "../components/design-system/NavBar";
import "../global.css";
import { useResponsive } from "../hooks/useResponsive";
import { ThemeProvider, useTheme } from "../hooks/useTheme";

const navItems: NavItem[] = [
	{
		id: "index",
		title: "Overview",
	},
	{
		id: "components",
		title: "Components",
	},
	{
		id: "tokens",
		title: "Design Tokens",
	},
	{
		id: "playground",
		title: "Playground",
	},
];

// Inner component that uses the theme
function RootLayoutInner() {
	const { theme } = useTheme();
	const { breakpoint } = useResponsive();
	const router = useRouter();
	const segments = useSegments();

	// Determine current active route
	const currentRoute = segments[0] || "index";

	// Handle navigation
	const handleNavigation = (routeId: string) => {
		switch (routeId) {
			case "index":
				router.push("/");
				break;
			case "components":
				router.push("/components");
				break;
			case "tokens":
				router.push("/tokens");
				break;
			case "playground":
				router.push("/playground");
				break;
		}
	};

	// Use native tabs for mobile and tablet, stack for desktop
	const isDesktop =
		breakpoint.name === "lg" ||
		breakpoint.name === "xl" ||
		breakpoint.name === "2xl";

	if (isDesktop) {
		// Desktop layout with Stack and custom NavBar
		return (
			<>
				<View style={{ flex: 1 }}>
					<NavBar
						items={navItems}
						activeId={currentRoute}
						onItemPress={handleNavigation}
					/>
					<Stack
						screenOptions={{
							headerShown: false,
							contentStyle: { backgroundColor: "transparent" },
						}}
					>
						<Stack.Screen name="index" />
						<Stack.Screen name="components" />
						<Stack.Screen name="tokens" />
						<Stack.Screen name="playground" />
					</Stack>
				</View>
				<StatusBar style={theme.mode === "dark" ? "light" : "dark"} />
			</>
		);
	}

	// Mobile/Tablet layout with custom NavBar at bottom and Stack
	return (
		<>
			<View style={{ flex: 1 }}>
				<Stack
					screenOptions={{
						headerShown: false,
						contentStyle: { backgroundColor: "transparent" },
					}}
				>
					<Stack.Screen name="index" />
					<Stack.Screen name="components" />
					<Stack.Screen name="tokens" />
					<Stack.Screen name="playground" />
				</Stack>
				<NavBar
					items={navItems}
					activeId={currentRoute}
					onItemPress={handleNavigation}
				/>
			</View>
			<StatusBar style={theme.mode === "dark" ? "light" : "dark"} />
		</>
	);
}

export default function RootLayout() {
	return (
		<SafeAreaProvider>
			<ThemeProvider>
				<RootLayoutInner />
			</ThemeProvider>
		</SafeAreaProvider>
	);
}
