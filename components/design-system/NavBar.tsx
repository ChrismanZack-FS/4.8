import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import {
	SafeAreaView,
	useSafeAreaInsets,
} from "react-native-safe-area-context";
import { designTokens } from "../../design-tokens";
import { useResponsive } from "../../hooks/useResponsive";

export interface NavItem {
	id: string;
	title: string;
	icon?: React.ReactNode;
}

interface NavBarProps {
	items: NavItem[];
	activeId: string;
	onItemPress: (id: string) => void;
}

export const NavBar: React.FC<NavBarProps> = ({
	items,
	activeId,
	onItemPress,
}) => {
	const { breakpoint } = useResponsive();
	const insets = useSafeAreaInsets();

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
			backgroundColor: designTokens.colors.neutral[50],
		};

		switch (layoutType) {
			case "mobile":
			case "tablet":
				return {
					...baseStyle,
					position: "absolute" as const,
					bottom: 0,
					left: 0,
					right: 0,
					borderTopWidth: 1,
					borderTopColor: designTokens.colors.neutral[300],
					paddingBottom: insets.bottom,
				};
			case "desktop":
				return {
					...baseStyle,
					borderBottomWidth: 1,
					borderBottomColor: designTokens.colors.neutral[300],
				};
		}
	};

	const getTabBarStyle = () => {
		switch (layoutType) {
			case "mobile":
				return {
					flexDirection: "row" as const,
					height: 40,
					paddingHorizontal: designTokens.spacing.sm,
				};
			case "tablet":
				return {
					flexDirection: "row" as const,
					height: 72,
					paddingHorizontal: designTokens.spacing.md,
					justifyContent: "center" as const,
					maxWidth: 600,
					alignSelf: "center" as const,
				};
			case "desktop":
				return {
					flexDirection: "row" as const,
					alignItems: "center" as const,
					height: 60,
					justifyContent: "flex-start" as const,
					paddingHorizontal:
						breakpoint.name === "2xl"
							? designTokens.spacing["2xl"]
							: breakpoint.name === "xl"
								? designTokens.spacing.xl
								: designTokens.spacing.lg,
					gap:
						breakpoint.name === "2xl" || breakpoint.name === "xl"
							? designTokens.spacing.xl
							: designTokens.spacing.lg,
				};
		}
	};

	const getTabStyle = () => {
		switch (layoutType) {
			case "mobile":
				return {
					flex: 1,
					alignItems: "center" as const,
					justifyContent: "center" as const,
					paddingVertical: designTokens.spacing.xs,
					position: "relative" as const,
				};
			case "tablet":
				return {
					flex: 1,
					alignItems: "center" as const,
					justifyContent: "center" as const,
					paddingVertical: designTokens.spacing.sm,
					position: "relative" as const,
					maxWidth: 120,
				};
			case "desktop":
				return {
					alignItems: "center" as const,
					justifyContent: "center" as const,
					paddingVertical: designTokens.spacing.md,
					paddingHorizontal: designTokens.spacing.sm, // Minimal horizontal padding
					position: "relative" as const,
					borderBottomWidth: 2,
					borderBottomColor: "transparent", // Default transparent bottom border
				};
		}
	};

	const getTextStyle = (isActive: boolean) => {
		const baseStyle = {
			fontWeight: isActive ? ("600" as const) : ("400" as const), // Traditional nav weight
		};

		switch (layoutType) {
			case "mobile":
				return {
					...baseStyle,
					fontSize: 11,
					textAlign: "center" as const,
					color: isActive
						? designTokens.colors.primary[500]
						: designTokens.colors.neutral[600],
				};
			case "tablet":
				return {
					...baseStyle,
					fontSize: 13,
					textAlign: "center" as const,
					color: isActive
						? designTokens.colors.primary[500]
						: designTokens.colors.neutral[600],
				};
			case "desktop":
				return {
					...baseStyle,
					fontSize: designTokens.typography.fontSize.base,
					color: isActive
						? designTokens.colors.primary[600] // Active link color
						: designTokens.colors.neutral[700], // Default link color
					textDecorationLine: "none" as const, // No underline on text, we use border
				};
		}
	};

	const getIndicatorStyle = () => {
		switch (layoutType) {
			case "mobile":
				return {
					position: "absolute" as const,
					top: 0,
					left: "25%" as any,
					right: "25%" as any,
					height: 2,
					backgroundColor: designTokens.colors.primary[500],
					borderRadius: 1,
				};
			case "tablet":
				return {
					position: "absolute" as const,
					top: 0,
					left: "20%" as any,
					right: "20%" as any,
					height: 3,
					backgroundColor: designTokens.colors.primary[500],
					borderRadius: 2,
				};
			case "desktop":
				return null;
		}
	};

	return (
		<SafeAreaView
			style={getContainerStyle()}
			edges={layoutType === "desktop" ? ["top"] : ["bottom"]}
		>
			<View style={getTabBarStyle()}>
				{items.map((item) => (
					<TouchableOpacity
						key={item.id}
						style={[
							getTabStyle(),
							activeId === item.id &&
								layoutType === "desktop" && {
									borderBottomColor: designTokens.colors.primary[600],
								},
						]}
						onPress={() => onItemPress(item.id)}
						accessibilityLabel={`Navigate to ${item.title}`}
					>
						{item.icon && (
							<View
								style={{
									marginBottom:
										layoutType === "desktop"
											? 0
											: layoutType === "tablet"
												? 4
												: 2,
									marginRight:
										layoutType === "desktop" ? designTokens.spacing.sm : 0,
								}}
							>
								{item.icon}
							</View>
						)}
						<Text style={getTextStyle(activeId === item.id)}>{item.title}</Text>
						{layoutType !== "desktop" &&
							activeId === item.id &&
							getIndicatorStyle() && <View style={getIndicatorStyle()} />}
					</TouchableOpacity>
				))}
			</View>
		</SafeAreaView>
	);
};
