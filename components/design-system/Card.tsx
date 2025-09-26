import React from "react";
import {
	View,
	Text,
	StyleSheet,
	Platform,
	TouchableOpacity,
} from "react-native";
import { useResponsive } from "../../hooks/useResponsive";
import { designTokens } from "../../design-tokens";
interface PlatformCardProps {
	title: string;
	content: string;
	onPress?: () => void;
	actions?: React.ReactNode;
	image?: React.ReactNode;
}
export const PlatformCard: React.FC<PlatformCardProps> = ({
	title,
	content,
	onPress,
	actions,
	image,
}) => {
	const { isDesktop, isTablet } = useResponsive();
	const getCardLayout = () => {
		if (isDesktop) {
			return "horizontal"; // Side-by-side layout with more space
		} else if (isTablet) {
			return "flexible"; // Adaptive based on orientation
		} else {
			return "vertical"; // Stacked layout for mobile
		}
	};
	const cardLayout = getCardLayout();
	const CardWrapper = onPress ? TouchableOpacity : View;
	const getCardStyles = () => {
		const baseStyles = {
			backgroundColor: designTokens.colors.neutral[50],
			borderRadius: designTokens.borderRadius.lg,
			padding: designTokens.spacing.lg,
			...designTokens.shadows.md,
		};
		if (cardLayout === "horizontal") {
			return {
				...baseStyles,
				flexDirection: "row" as const,
				minHeight: 120,
				maxWidth: 600,
			};
		} else {
			return {
				...baseStyles,
				flexDirection: "column" as const,
				marginVertical: designTokens.spacing.sm,
			};
		}
	};
	const getContentLayout = () => {
		if (cardLayout === "horizontal") {
			return {
				imageContainer: styles.horizontalImageContainer,
				contentContainer: styles.horizontalContentContainer,
				textContainer: styles.horizontalTextContainer,
				actionsContainer: styles.horizontalActionsContainer,
			};
		} else {
			return {
				imageContainer: styles.verticalImageContainer,
				contentContainer: styles.verticalContentContainer,
				textContainer: styles.verticalTextContainer,
				actionsContainer: styles.verticalActionsContainer,
			};
		}
	};
	const layout = getContentLayout();
	return (
		<CardWrapper
			style={getCardStyles()}
			onPress={onPress}
			accessible={!!onPress}
			accessibilityRole={onPress ? "button" : undefined}
			// Web-specific hover effects
			{...(Platform.OS === "web" &&
				onPress && {
					onMouseEnter: (e: any) => {
						e.target.style.transform = "translateY(-2px)";
						e.target.style.boxShadow = "0 8px 25px 0 rgba(0, 0, 0, 0.15)";
					},
					onMouseLeave: (e: any) => {
						e.target.style.transform = "translateY(0)";
						e.target.style.boxShadow = designTokens.shadows.md.boxShadow;
					},
				})}
		>
			{image && <View style={layout.imageContainer}>{image}</View>}

			<View style={layout.contentContainer}>
				<View style={layout.textContainer}>
					<Text style={styles.title}>{title}</Text>
					<Text style={styles.content}>{content}</Text>
				</View>

				{actions && <View style={layout.actionsContainer}>{actions}</View>}
			</View>
		</CardWrapper>
	);
};
const styles = StyleSheet.create({
	title: {
		fontSize: designTokens.typography.fontSize.lg,
		fontWeight: "600",
		color: designTokens.colors.neutral[900],
		marginBottom: designTokens.spacing.xs,
	},
	content: {
		fontSize: designTokens.typography.fontSize.base,
		color: designTokens.colors.neutral[600],
		lineHeight: designTokens.typography.lineHeight.normal,
	},

	// Horizontal layout styles (desktop)
	horizontalImageContainer: {
		width: 120,
		height: 80,
		borderRadius: designTokens.borderRadius.md,
		overflow: "hidden",
		marginRight: designTokens.spacing.lg,
	},
	horizontalContentContainer: {
		flex: 1,
		justifyContent: "space-between",
	},
	horizontalTextContainer: {
		flex: 1,
	},
	horizontalActionsContainer: {
		flexDirection: "row",
		justifyContent: "flex-end",
		marginTop: designTokens.spacing.md,
	},

	// Vertical layout styles (mobile/tablet)
	verticalImageContainer: {
		width: "100%",
		height: 200,
		borderRadius: designTokens.borderRadius.md,
		overflow: "hidden",
		marginBottom: designTokens.spacing.md,
	},
	verticalContentContainer: {
		flex: 1,
	},
	verticalTextContainer: {
		marginBottom: designTokens.spacing.md,
	},
	verticalActionsContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
	},
});
