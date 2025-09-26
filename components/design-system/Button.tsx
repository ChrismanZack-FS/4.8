import React from "react";
import {
	ActivityIndicator,
	Text,
	TextStyle,
	TouchableOpacity,
	ViewStyle,
} from "react-native";
import { useResponsive } from "../../hooks/useResponsive";
import { useTheme } from "../../hooks/useTheme";
interface ButtonProps {
	children: React.ReactNode;
	variant?: "primary" | "secondary" | "outline" | "ghost";
	size?: "sm" | "md" | "lg";
	disabled?: boolean;
	loading?: boolean;
	fullWidth?: boolean;
	onPress?: () => void;
	style?: ViewStyle;
	testID?: string;
}
export const Button: React.FC<ButtonProps> = ({
	children,
	variant = "primary",
	size = "md",
	disabled = false,
	loading = false,
	fullWidth = false,
	onPress,
	style,
	testID,
}) => {
	const { theme } = useTheme();
	const { responsive, isWeb } = useResponsive();
	const [isHovered, setIsHovered] = React.useState(false);
	// Responsive sizing
	const buttonSize = responsive({
		xs: size === "lg" ? "md" : size, // Smaller on mobile
		md: size,
	});
	const getButtonStyles = (): ViewStyle => {
		const baseStyles: ViewStyle = {
			borderRadius: theme.spacing.sm,
			alignItems: "center",
			justifyContent: "center",
			flexDirection: "row",
			minHeight: buttonSize === "sm" ? 32 : buttonSize === "md" ? 40 : 48,
			paddingHorizontal:
				buttonSize === "sm" ? theme.spacing.sm : theme.spacing.md,
			opacity: disabled || loading ? 0.6 : 1,
		};
		// Platform-specific adjustments
		const webStyles = isWeb
			? {
					cursor: (disabled ? "not-allowed" : "pointer") as
						| "pointer"
						| "not-allowed",
					userSelect: "none" as "none",
				}
			: {};

		const hoverStyle =
			isWeb && isHovered && !disabled && !loading ? { opacity: 0.8 } : {};

		if (fullWidth) {
			baseStyles.width = "100%";
		}
		// Variant styles
		switch (variant) {
			case "primary":
				return {
					...baseStyles,
					...webStyles,
					...hoverStyle,
					backgroundColor: theme.colors.primary[500],
					borderWidth: 0,
				} as ViewStyle;
			case "secondary":
				return {
					...baseStyles,
					...webStyles,
					...hoverStyle,
					backgroundColor: theme.colors.neutral[100],
					borderWidth: 0,
				} as ViewStyle;
			case "outline":
				return {
					...baseStyles,
					...webStyles,
					...hoverStyle,
					backgroundColor: "transparent",
					borderWidth: 1,
					borderColor: theme.colors.primary[500],
				} as ViewStyle;
			case "ghost":
				return {
					...baseStyles,
					...webStyles,
					...hoverStyle,
					backgroundColor: "transparent",
					borderWidth: 0,
				} as ViewStyle;
			default:
				return { ...baseStyles, ...webStyles, ...hoverStyle } as ViewStyle;
		}
	};
	const getTextStyles = (): TextStyle => {
		const baseStyles: TextStyle = {
			fontSize:
				buttonSize === "sm"
					? theme.typography.fontSize.sm
					: theme.typography.fontSize.base,
			fontWeight: theme.typography.fontWeight.medium as TextStyle["fontWeight"],
			fontFamily: theme.typography.fontFamily.sans,
		};
		// Variant text colors
		switch (variant) {
			case "primary":
				return {
					...baseStyles,
					color: theme.colors.neutral[50],
				};
			case "secondary":
				return {
					...baseStyles,
					color: theme.colors.neutral[600],
				};
			case "outline":
			case "ghost":
				return {
					...baseStyles,
					color: theme.colors.primary[500],
				};
			default:
				return baseStyles;
		}
	};
	const handlePress = () => {
		if (disabled || loading) return;
		onPress?.();
	};
	return (
		<TouchableOpacity
			style={[getButtonStyles(), style]}
			onPress={handlePress}
			disabled={disabled || loading}
			testID={testID}
			accessibilityRole="button"
			accessibilityState={{ disabled: disabled || loading }}
			// Web-specific props
			{...(isWeb && {
				onMouseEnter: () => {
					setIsHovered(true);
				},
				onMouseLeave: () => {
					setIsHovered(false);
				},
			})}
		>
			{loading && (
				<ActivityIndicator
					size="small"
					color={
						variant === "primary"
							? theme.colors.neutral[50]
							: theme.colors.primary[500]
					}
					style={{ marginRight: theme.spacing.xs }}
				/>
			)}
			<Text style={getTextStyles()}>{children}</Text>
		</TouchableOpacity>
	);
};
