import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../components/design-system/Button";
import { Input } from "../components/design-system/Input";
import { Modal } from "../components/design-system/Modal";
import { designTokens } from "../design-tokens";
import { useResponsive } from "../hooks/useResponsive";
import { useTheme } from "../hooks/useTheme";

export default function ComponentsPage() {
	const [modalVisible, setModalVisible] = React.useState(false);
	const [inputValue, setInputValue] = React.useState("");
	const insets = useSafeAreaInsets();
	const { breakpoint } = useResponsive();
	const { theme } = useTheme();

	// Determine if we need top safe area (mobile/tablet)
	const isMobileOrTablet =
		breakpoint.name === "xs" ||
		breakpoint.name === "sm" ||
		breakpoint.name === "md";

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
				<Text style={styles.title}>Component Library</Text>
				<Text style={styles.subtitle}>Explore our reusable UI components</Text>
			</View>
			{/* Buttons Section */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Buttons</Text>
				<View style={styles.componentGroup}>
					<Text style={styles.componentLabel}>Variants</Text>
					<View style={styles.buttonRow}>
						<Button onPress={() => {}}>Primary</Button>
						<Button variant="secondary" onPress={() => {}}>
							Secondary
						</Button>
					</View>
					<View style={styles.buttonRow}>
						<Button variant="outline" onPress={() => {}}>
							Outline
						</Button>
						<Button variant="ghost" onPress={() => {}}>
							Ghost
						</Button>
					</View>
				</View>
			</View>

			{/* Input Section */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Input Fields</Text>
				<View style={styles.componentGroup}>
					<Input
						placeholder="Basic input..."
						value={inputValue}
						onChangeText={setInputValue}
					/>
					<Input
						placeholder="Password input..."
						secureTextEntry
						value=""
						onChangeText={() => {}}
					/>
				</View>
			</View>

			{/* Modal Section */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Modals</Text>
				<View style={styles.componentGroup}>
					<Button onPress={() => setModalVisible(true)}>Show Modal</Button>
				</View>
			</View>

			<Modal
				visible={modalVisible}
				onClose={() => setModalVisible(false)}
				title="Example Modal"
			>
				<Text style={{ color: theme.colors.text.secondary }}>
					This modal demonstrates our modal component!
				</Text>
				<Button
					onPress={() => setModalVisible(false)}
					style={{ marginTop: 16 }}
				>
					Close Modal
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
		headerContent: {
			alignItems: "center",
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
		},
		section: {
			margin: theme.spacing.lg,
			backgroundColor: theme.colors.background.surface,
			borderRadius: theme.spacing.md,
			padding: theme.spacing.lg,
			shadowColor: theme.mode === "dark" ? "#000" : "#000",
			shadowOffset: { width: 0, height: 2 },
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
		componentGroup: {
			gap: theme.spacing.md,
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
			flexWrap: "wrap",
		},
	});
