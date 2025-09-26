import React from "react";
import {
	Pressable,
	Modal as RNModal,
	ScrollView,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { designTokens } from "../../design-tokens";
import { useResponsive } from "../../hooks/useResponsive";
import { useTheme } from "../../hooks/useTheme";

interface ModalProps {
	visible: boolean;
	onClose: () => void;
	title?: string;
	children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
	visible,
	onClose,
	title,
	children,
}) => {
	const { isPhone } = useResponsive();
	const { theme } = useTheme();

	// Mobile: Bottom sheet style
	const mobileStyles = {
		container: {
			flex: 1,
			justifyContent: "flex-end" as const,
			backgroundColor: "rgba(0, 0, 0, 0.5)",
		},
		content: {
			backgroundColor: theme.colors.background.surface,
			borderTopLeftRadius: designTokens.borderRadius.lg,
			borderTopRightRadius: designTokens.borderRadius.lg,
			maxHeight: "90%" as const,
			...(designTokens.shadows.lg as any),
		},
	};

	// Desktop: Center dialog style
	const desktopStyles = {
		container: {
			flex: 1,
			justifyContent: "center" as const,
			alignItems: "center" as const,
			backgroundColor: "rgba(0, 0, 0, 0.5)",
			padding: designTokens.spacing.lg,
		},
		content: {
			backgroundColor: theme.colors.background.surface,
			borderRadius: designTokens.borderRadius.lg,
			maxWidth: 500,
			width: "100%" as const,
			maxHeight: "80%" as const,
			...(designTokens.shadows.lg as any),
		},
	};

	const styles = isPhone ? mobileStyles : desktopStyles;

	const headerStyle = {
		flexDirection: "row" as const,
		justifyContent: "space-between" as const,
		alignItems: "center" as const,
		padding: designTokens.spacing.lg,
		borderBottomWidth: 1,
		borderBottomColor:
			theme.mode === "dark"
				? theme.colors.neutral[600]
				: theme.colors.neutral[300],
	};

	const titleStyle = {
		fontSize: designTokens.typography.fontSize.lg,
		fontWeight: "600" as const,
		color: theme.colors.text.primary,
	};

	const closeButtonStyle = {
		padding: designTokens.spacing.sm,
		borderRadius: designTokens.borderRadius.md,
	};

	const bodyStyle = {
		padding: designTokens.spacing.lg,
	};

	return (
		<RNModal
			visible={visible}
			transparent
			animationType={isPhone ? "slide" : "fade"}
			onRequestClose={onClose}
		>
			<Pressable style={styles.container} onPress={onClose}>
				<Pressable style={styles.content} onPress={() => {}}>
					{/* Header */}
					<View style={headerStyle}>
						{title && <Text style={titleStyle}>{title}</Text>}
						<TouchableOpacity
							style={closeButtonStyle}
							onPress={onClose}
							accessibilityLabel="Close modal"
						>
							<Text
								style={{
									fontSize: 18,
									color: theme.colors.text.secondary,
								}}
							>
								✕
							</Text>
						</TouchableOpacity>
					</View>

					{/* Body */}
					<ScrollView style={bodyStyle} showsVerticalScrollIndicator={false}>
						{children}
					</ScrollView>
				</Pressable>
			</Pressable>
		</RNModal>
	);
};
