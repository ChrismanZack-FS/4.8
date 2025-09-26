import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";
import { colors } from "../design-tokens/colors";
import { breakpoints } from "../design-tokens/platform";
import { spacing } from "../design-tokens/spacing";
import { typography } from "../design-tokens/typography";
interface Theme {
	colors: typeof colors & {
		// Extend the existing background and text structures
		background: typeof colors.background & {
			surface: string; // For cards/sections
			elevated: string; // For elevated surfaces
		};
		text: typeof colors.text & {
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

			background: {
				...colors.background,

				primary:
					themeMode === "dark"
						? colors.background.primary
						: colors.background.secondary,
				secondary:
					themeMode === "dark"
						? colors.neutral[900]
						: colors.background.primary,
				surface: themeMode === "dark" ? colors.secondary[600] : "#ffffff",
				elevated:
					themeMode === "dark" ? colors.neutral[700] : colors.background.light,
			},

			text: {
				...colors.text,

				primary:
					themeMode === "dark"
						? colors.text.primary
						: colors.background.primary,
				secondary:
					themeMode === "dark" ? colors.neutral[200] : colors.text.secondary,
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
