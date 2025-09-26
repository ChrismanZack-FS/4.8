import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../components/design-system/Button";
import { Input } from "../components/design-system/Input";
import { Modal } from "../components/design-system/Modal";
import { designTokens } from "../design-tokens";
import { useResponsive } from "../hooks/useResponsive";
import { useTheme } from "../hooks/useTheme";

export default function HomePage() {
	const [modalVisible, setModalVisible] = React.useState(false);
	const [inputValue, setInputValue] = React.useState("");
	const insets = useSafeAreaInsets();
	const { breakpoint } = useResponsive();
	const { theme, toggleTheme } = useTheme();

	// Determine if we need top safe area (mobile/tablet)
	const isMobileOrTablet =
		breakpoint.name === "xs" ||
		breakpoint.name === "sm" ||
		breakpoint.name === "md";

	const navItems = [
		{ id: "overview", title: "Overview" },
		{ id: "components", title: "Components" },
		{ id: "tokens", title: "Design Tokens" },
		{ id: "playground", title: "Playground" },
	];

	// Create dynamic styles using theme
	const styles = createStyles(theme);

	return (
		<ScrollView
			style={styles.container}
			contentInsetAdjustmentBehavior="automatic"
			showsVerticalScrollIndicator={false}
			contentContainerStyle={{ paddingBottom: insets.bottom + 50 }}
		>
			{/* Header Section */}
			<View
				style={[
					styles.header,
					isMobileOrTablet && {
						paddingTop: insets.top + designTokens.spacing.lg,
					},
				]}
			>
				<Text style={styles.title}>Design System Portfolio</Text>
				<Text style={styles.subtitle}>
					A comprehensive component library showcasing our design tokens and
					reusable components
				</Text>

				{/* Theme Toggle Button */}
				<View style={styles.themeToggle}>
					<Button variant="outline" onPress={toggleTheme}>
						{theme.mode === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
					</Button>
				</View>
			</View>

			{/* Design Tokens Showcase */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Colors</Text>
				<View style={styles.colorRow}>
					<View
						style={[
							styles.colorSwatch,
							{ backgroundColor: designTokens.colors.primary[500] },
						]}
					/>
					<View
						style={[
							styles.colorSwatch,
							{ backgroundColor: designTokens.colors.secondary[500] },
						]}
					/>
					<View
						style={[
							styles.colorSwatch,
							{ backgroundColor: designTokens.colors.background.primary },
						]}
					/>
					<View
						style={[
							styles.colorSwatch,
							{ backgroundColor: designTokens.colors.background.secondary },
						]}
					/>
				</View>
			</View>

			{/* Components Showcase */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Components</Text>

				<View style={styles.componentGroup}>
					<Text style={styles.componentLabel}>Buttons</Text>
					<View style={styles.buttonRow}>
						<Button onPress={() => {}}>Primary</Button>
						<Button variant="secondary" onPress={() => {}}>
							Secondary
						</Button>
						<Button variant="ghost" onPress={() => {}}>
							Ghost
						</Button>
					</View>
				</View>

				<View style={styles.componentGroup}>
					<Text style={styles.componentLabel}>Input</Text>
					<Input
						placeholder="Enter text here..."
						value={inputValue}
						onChangeText={setInputValue}
					/>
				</View>

				<View style={styles.componentGroup}>
					<Text style={styles.componentLabel}>Modal</Text>
					<Button onPress={() => setModalVisible(true)}>Show Modal</Button>
				</View>
			</View>

			<Modal
				visible={modalVisible}
				onClose={() => setModalVisible(false)}
				title="Example Modal"
			>
				<Text style={{ color: theme.colors.text.secondary }}>
					This is an example modal component!
				</Text>
				<Button
					onPress={() => setModalVisible(false)}
					style={{ marginTop: 16 }}
				>
					Close
				</Button>
			</Modal>
		</ScrollView>
	);
}

// Dynamic styles function that uses theme
const createStyles = (theme: any) =>
	StyleSheet.create({
		container: {
			flex: 1,
			backgroundColor: theme.colors.background.primary,
		},
		header: {
			padding: theme.spacing.lg,
			alignItems: "center",
			backgroundColor: theme.colors.background.primary,
		},
		title: {
			fontSize: theme.typography.fontSize["2xl"],
			fontWeight: "bold",
			color: theme.colors.text.primary,
			marginBottom: theme.spacing.md,
			textAlign: "center",
		},
		subtitle: {
			fontSize: theme.typography.fontSize.base,
			color: theme.colors.text.primary,
			textAlign: "center",
			opacity: 0.8,
			marginBottom: theme.spacing.lg,
		},
		themeToggle: {
			marginTop: theme.spacing.md,
		},
		section: {
			margin: theme.spacing.lg,
			backgroundColor: theme.colors.background.surface,
			borderRadius: theme.spacing.md,
			padding: theme.spacing.lg,
			shadowColor: theme.mode === "dark" ? "#000" : "#000",
			shadowOffset: {
				width: 0,
				height: 2,
			},
			shadowOpacity: theme.mode === "dark" ? 0.3 : 0.1,
			shadowRadius: 3.84,
			elevation: 5,
		},
		sectionTitle: {
			fontSize: theme.typography.fontSize.xl,
			fontWeight: "600",
			color:
				theme.mode === "dark"
					? theme.colors.text.primary
					: theme.colors.secondary[800],
			marginBottom: theme.spacing.md,
		},
		colorRow: {
			flexDirection: "row",
			gap: theme.spacing.sm,
		},
		colorSwatch: {
			width: 60,
			height: 60,
			borderRadius: theme.spacing.sm,
			borderWidth: 2,
			borderColor:
				theme.mode === "dark"
					? theme.colors.neutral[600]
					: theme.colors.neutral[300],
		},
		componentGroup: {
			marginBottom: theme.spacing.lg,
		},
		componentLabel: {
			fontSize: theme.typography.fontSize.sm,
			fontWeight: "600",
			color:
				theme.mode === "dark"
					? theme.colors.text.primary
					: theme.colors.secondary[600],
			marginBottom: theme.spacing.sm,
			textTransform: "uppercase",
		},
		buttonRow: {
			flexDirection: "row",
			gap: theme.spacing.md,
		},
	});
