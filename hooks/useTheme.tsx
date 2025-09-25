import React, { createContext, useContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors } from "../design-tokens/colors";
import { spacing } from "../design-tokens/spacing";
import { typography } from "../design-tokens/typography";
import { breakpoints } from "../design-tokens/platform";
interface Theme {
	colors: typeof colors & {
		background: string;
		surface: string;
		text: {
			primary: string;
			secondary: string;
			disabled: string;
		};
	};
	spacing: typeof spacing;
	typography: typeof typography;
	breakpoints: typeof breakpoints;
	mode: "light" | "dark";
}
interface ThemeContextType {
	theme: Theme;
	toggleTheme: () => void;
	setTheme: (mode: "light" | "dark") => void;
}
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
export const useTheme = (): ThemeContextType => {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error("useTheme must be used within a ThemeProvider");
	}
	return context;
};
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const systemColorScheme = useColorScheme();
	const [themeMode, setThemeMode] = useState<"light" | "dark">("light");
	// Load saved theme preference
	useEffect(() => {
		const loadTheme = async () => {
			try {
				const savedTheme = await AsyncStorage.getItem("app_theme");
				if (savedTheme) {
					setThemeMode(savedTheme as "light" | "dark");
				} else {
					// Use system preference as default
					setThemeMode(systemColorScheme || "light");
				}
			} catch (error) {
				console.error("Failed to load theme preference:", error);
			}
		};
		loadTheme();
	}, [systemColorScheme]);
	// Create theme object with mode-specific overrides
	const theme: Theme = {
		colors: {
			...colors,
			// Override colors based on theme mode
			background:
				themeMode === "dark" ? colors.neutral[900] : colors.neutral[50],
			surface: themeMode === "dark" ? colors.neutral[800] : colors.neutral[100],
			text: {
				primary:
					themeMode === "dark" ? colors.neutral[50] : colors.neutral[900],
				secondary:
					themeMode === "dark" ? colors.neutral[300] : colors.neutral[600],
				disabled:
					themeMode === "dark" ? colors.neutral[600] : colors.neutral[400],
			},
		},
		spacing,
		typography,
		breakpoints,
		mode: themeMode,
	};
	const toggleTheme = async () => {
		const newMode = themeMode === "light" ? "dark" : "light";
		setThemeMode(newMode);
		try {
			await AsyncStorage.setItem("app_theme", newMode);
		} catch (error) {
			console.error("Failed to save theme preference:", error);
		}
	};
	const setTheme = async (mode: "light" | "dark") => {
		setThemeMode(mode);
		try {
			await AsyncStorage.setItem("app_theme", mode);
		} catch (error) {
			console.error("Failed to save theme preference:", error);
		}
	};
	return (
		<ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};
