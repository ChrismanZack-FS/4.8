import React from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { designTokens } from "../../design-tokens";
import { useResponsive } from "../../hooks/useResponsive";
import { useTheme } from "../../hooks/useTheme";
interface ResponsiveLayoutProps {
	children: React.ReactNode;
	maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
	padding?: boolean;
	scrollable?: boolean;
	sidebarContent?: React.ReactNode;
	headerContent?: React.ReactNode;
}
export const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({
	children,
	maxWidth = "lg",
	padding = true,
	scrollable = true,
	sidebarContent,
	headerContent,
}) => {
	const { breakpoint } = useResponsive();
	const insets = useSafeAreaInsets();
	const { theme } = useTheme();

	// Responsive layout decisions based on breakpoint
	const getLayoutType = () => {
		switch (breakpoint.name) {
			case "xs":
			case "sm":
				return "mobile";
			case "md":
				return "tablet";
			case "lg":
			case "xl":
			case "2xl":
			default:
				return "desktop";
		}
	};

	const layoutType = getLayoutType();

	// Dynamic styling based on breakpoint
	const getContainerStyle = () => {
		const baseStyle = {
			flex: 1,
			backgroundColor: theme.colors.background.primary,
		};

		switch (layoutType) {
			case "mobile":
				return {
					...baseStyle,
					paddingHorizontal:
						breakpoint.name === "xs"
							? designTokens.spacing.xs
							: designTokens.spacing.sm,
				};
			case "tablet":
				return {
					...baseStyle,
					paddingHorizontal: designTokens.spacing.md,
				};
			case "desktop":
				return sidebarContent
					? {
							...baseStyle,
							flexDirection: "row" as const,
						}
					: baseStyle;
		}
	};

	const getHeaderStyle = () => {
		const baseStyle = {
			backgroundColor: designTokens.colors.neutral[100],
			borderBottomWidth: 1,
			borderBottomColor: designTokens.colors.neutral[300],
		};

		switch (layoutType) {
			case "mobile":
				return {
					...baseStyle,
					paddingTop:
						insets.top +
						(breakpoint.name === "xs"
							? designTokens.spacing.xs
							: designTokens.spacing.sm),
					paddingVertical: designTokens.spacing.sm,
					paddingHorizontal: designTokens.spacing.md,
				};
			case "tablet":
				return {
					...baseStyle,
					paddingVertical: designTokens.spacing.md,
					paddingHorizontal: designTokens.spacing.lg,
				};
			case "desktop":
				return {
					...baseStyle,
					paddingVertical: designTokens.spacing.md,
					paddingHorizontal:
						breakpoint.name === "2xl"
							? designTokens.spacing["2xl"]
							: breakpoint.name === "xl"
								? designTokens.spacing.xl
								: designTokens.spacing.lg,
				};
		}
	};

	const getContentWidth = (): number | "100%" => {
		const maxWidths = {
			sm: 640,
			md: 768,
			lg: 1024,
			xl: 1280,
			full: "100%" as const,
		};
		return maxWidths[maxWidth];
	};

	const getContentPadding = () => {
		if (!padding) return 0;

		switch (layoutType) {
			case "mobile":
				return breakpoint.name === "xs"
					? designTokens.spacing.sm
					: designTokens.spacing.md;
			case "tablet":
				return designTokens.spacing.lg;
			case "desktop":
				return breakpoint.name === "2xl" || breakpoint.name === "xl"
					? designTokens.spacing.xl
					: designTokens.spacing.lg;
		}
	};

	const getSidebarWidth = () => {
		switch (breakpoint.name) {
			case "lg":
				return 240;
			case "xl":
				return 280;
			case "2xl":
				return 320;
			default:
				return 280;
		}
	};

	const Container = scrollable ? ScrollView : View;

	// Desktop with sidebar layout
	if (layoutType === "desktop" && sidebarContent) {
		return (
			<View style={getContainerStyle()}>
				{/* Sidebar */}
				<View
					style={{
						width: getSidebarWidth(),
						backgroundColor: designTokens.colors.neutral[100],
						borderRightWidth: 1,
						borderRightColor: designTokens.colors.neutral[300],
					}}
				>
					{sidebarContent}
				</View>

				{/* Main content area */}
				<View style={{ flex: 1 }}>
					{headerContent && (
						<View style={getHeaderStyle()}>{headerContent}</View>
					)}

					<Container
						style={[{ flex: 1 }, { padding: getContentPadding() }]}
						contentContainerStyle={scrollable ? { flexGrow: 1 } : undefined}
					>
						<View
							style={[
								{ flex: 1, alignSelf: "center", width: "100%" },
								{ maxWidth: getContentWidth() },
							]}
						>
							{children}
						</View>
					</Container>
				</View>
			</View>
		);
	}

	// Mobile and Tablet layouts
	const shouldAddTopPadding = layoutType === "mobile" && !headerContent;

	return (
		<View
			style={[
				getContainerStyle(),
				shouldAddTopPadding && { paddingTop: insets.top },
			]}
		>
			{headerContent && <View style={getHeaderStyle()}>{headerContent}</View>}

			<Container
				style={[{ flex: 1 }, { padding: getContentPadding() }]}
				contentContainerStyle={scrollable ? { flexGrow: 1 } : undefined}
			>
				<View
					style={[
						{ flex: 1, alignSelf: "center", width: "100%" },
						{ maxWidth: getContentWidth() },
					]}
				>
					{children}
				</View>
			</Container>
		</View>
	);
};
