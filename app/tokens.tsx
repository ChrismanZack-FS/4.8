import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { designTokens } from "../design-tokens";
import { useResponsive } from "../hooks/useResponsive";
import { useTheme } from "../hooks/useTheme";

export default function DesignTokensPage() {
	const insets = useSafeAreaInsets();
	const { breakpoint } = useResponsive();
	const { theme } = useTheme();

	// Determine if we need top safe area (mobile/tablet)
	const isMobileOrTablet =
		breakpoint.name === "xs" ||
		breakpoint.name === "sm" ||
		breakpoint.name === "md";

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
				<Text style={styles.title}>Design Tokens</Text>
				<Text style={styles.subtitle}>
					Our design system's foundational values
				</Text>
			</View>
			{/* Colors Section */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Colors</Text>

				<View style={styles.colorGroup}>
					<Text style={styles.colorGroupTitle}>Primary</Text>
					<View style={styles.colorRow}>
						<View
							style={[
								styles.colorSwatch,
								{ backgroundColor: designTokens.colors.primary[500] },
							]}
						>
							<Text style={styles.colorLabel}>Primary</Text>
						</View>
						<View
							style={[
								styles.colorSwatch,
								{ backgroundColor: designTokens.colors.primary[600] },
							]}
						>
							<Text style={styles.colorLabel}>Primary 600</Text>
						</View>
					</View>
				</View>

				<View style={styles.colorGroup}>
					<Text style={styles.colorGroupTitle}>Secondary</Text>
					<View style={styles.colorRow}>
						<View
							style={[
								styles.colorSwatch,
								{ backgroundColor: designTokens.colors.secondary[500] },
							]}
						>
							<Text style={styles.colorLabel}>Secondary</Text>
						</View>
						<View
							style={[
								styles.colorSwatch,
								{ backgroundColor: designTokens.colors.secondary[600] },
							]}
						>
							<Text style={styles.colorLabel}>Secondary 600</Text>
						</View>
					</View>
				</View>

				<View style={styles.colorGroup}>
					<Text style={styles.colorGroupTitle}>Background</Text>
					<View style={styles.colorRow}>
						<View
							style={[
								styles.colorSwatch,
								{ backgroundColor: designTokens.colors.background.primary },
							]}
						>
							<Text
								style={[
									styles.colorLabel,
									{ color: designTokens.colors.text.primary },
								]}
							>
								Background Primary
							</Text>
						</View>
						<View
							style={[
								styles.colorSwatch,
								{ backgroundColor: designTokens.colors.background.secondary },
							]}
						>
							<Text style={styles.colorLabel}>Background Secondary</Text>
						</View>
					</View>
				</View>
			</View>

			{/* Typography Section */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Typography</Text>

				<View style={styles.typographyGroup}>
					<Text
						style={[
							styles.typographyExample,
							{
								fontSize:
									designTokens.typography.fontSize[
										"2xl" as keyof typeof designTokens.typography.fontSize
									],
							},
						]}
					>
						2XL Heading
					</Text>
					<Text
						style={[
							styles.typographyExample,
							{ fontSize: designTokens.typography.fontSize.xl },
						]}
					>
						XL Heading
					</Text>
					<Text
						style={[
							styles.typographyExample,
							{ fontSize: designTokens.typography.fontSize.lg },
						]}
					>
						Large Text
					</Text>
					<Text
						style={[
							styles.typographyExample,
							{ fontSize: designTokens.typography.fontSize.base },
						]}
					>
						Base Text
					</Text>
					<Text
						style={[
							styles.typographyExample,
							{ fontSize: designTokens.typography.fontSize.sm },
						]}
					>
						Small Text
					</Text>
				</View>
			</View>

			{/* Spacing Section */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Spacing</Text>
				<Text style={styles.description}>Our spacing scale.</Text>

				<View style={styles.spacingGroup}>
					<View style={styles.spacingExample}>
						<View
							style={[styles.spacingBar, { width: designTokens.spacing.xs }]}
						/>
						<Text style={styles.spacingLabel}>
							XS ({designTokens.spacing.xs}px)
						</Text>
					</View>
					<View style={styles.spacingExample}>
						<View
							style={[styles.spacingBar, { width: designTokens.spacing.sm }]}
						/>
						<Text style={styles.spacingLabel}>
							SM ({designTokens.spacing.sm}px)
						</Text>
					</View>
					<View style={styles.spacingExample}>
						<View
							style={[styles.spacingBar, { width: designTokens.spacing.md }]}
						/>
						<Text style={styles.spacingLabel}>
							MD ({designTokens.spacing.md}px)
						</Text>
					</View>
					<View style={styles.spacingExample}>
						<View
							style={[styles.spacingBar, { width: designTokens.spacing.lg }]}
						/>
						<Text style={styles.spacingLabel}>
							LG ({designTokens.spacing.lg}px)
						</Text>
					</View>
					<View style={styles.spacingExample}>
						<View
							style={[styles.spacingBar, { width: designTokens.spacing.xl }]}
						/>
						<Text style={styles.spacingLabel}>
							XL ({designTokens.spacing.xl}px)
						</Text>
					</View>
				</View>
			</View>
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
		description: {
			fontSize: theme.typography.fontSize.sm,
			color:
				theme.mode === "dark"
					? theme.colors.text.secondary
					: theme.colors.secondary[600],
			marginBottom: theme.spacing.lg,
			lineHeight: 20,
		},
		colorGroup: {
			marginBottom: theme.spacing.lg,
		},
		colorGroupTitle: {
			fontSize: theme.typography.fontSize.sm,
			fontWeight: "600",
			color:
				theme.mode === "dark"
					? theme.colors.text.primary
					: theme.colors.secondary[700],
			marginBottom: theme.spacing.sm,
			textTransform: "uppercase",
		},
		colorRow: {
			flexDirection: "row",
			gap: theme.spacing.sm,
			flexWrap: "wrap",
		},
		colorSwatch: {
			height: 80,
			minWidth: 120,
			borderRadius: theme.spacing.sm,
			justifyContent: "center",
			alignItems: "center",
			borderWidth: 1,
			borderColor:
				theme.mode === "dark"
					? theme.colors.neutral[600]
					: theme.colors.neutral[300],
		},
		colorLabel: {
			fontSize: 10,
			fontWeight: "600",
			textAlign: "center",
			color: theme.mode === "dark" ? "#fff" : "#000",
		},
		typographyGroup: {
			gap: theme.spacing.sm,
		},
		typographyExample: {
			color:
				theme.mode === "dark"
					? theme.colors.text.primary
					: theme.colors.secondary[800],
			marginBottom: theme.spacing.xs,
		},
		spacingGroup: {
			gap: theme.spacing.md,
		},
		spacingExample: {
			flexDirection: "row",
			alignItems: "center",
			gap: theme.spacing.md,
		},
		spacingBar: {
			height: 20,
			backgroundColor: theme.colors.primary[500],
			borderRadius: 2,
		},
		spacingLabel: {
			fontSize: theme.typography.fontSize.sm,
			color:
				theme.mode === "dark"
					? theme.colors.text.secondary
					: theme.colors.secondary[600],
			fontWeight: "500",
		},
	});
