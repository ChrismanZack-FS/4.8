import React, { forwardRef, useState } from "react";
import {
	Text,
	TextInput,
	TextInputProps,
	TouchableOpacity,
	View,
} from "react-native";
import { designTokens } from "../../design-tokens";

interface InputProps extends Omit<TextInputProps, "style"> {
	label?: string;
	error?: string;
	helperText?: string;
	type?: "text" | "email" | "password";
	required?: boolean;
	disabled?: boolean;
}

export const Input = forwardRef<TextInput, InputProps>(
	(
		{
			label,
			error,
			helperText,
			type = "text",
			required = false,
			disabled = false,
			...props
		},
		ref
	) => {
		const [isFocused, setIsFocused] = useState(false);
		const [showPassword, setShowPassword] = useState(false);

		// Get keyboard type based on input type
		const getKeyboardType = () => {
			switch (type) {
				case "email":
					return "email-address" as const;
				default:
					return "default" as const;
			}
		};

		// Base styles
		const containerStyle = {
			marginBottom: designTokens.spacing.md,
		};

		const labelStyle = {
			fontSize: designTokens.typography.fontSize.sm,
			fontWeight: "600" as const,
			color: error
				? designTokens.colors.semantic.error
				: designTokens.colors.neutral[800],
			marginBottom: designTokens.spacing.xs,
		};

		const inputWrapperStyle = {
			flexDirection: "row" as const,
			alignItems: "center" as const,
			minHeight: 44,
			paddingHorizontal: designTokens.spacing.md,
			backgroundColor: disabled
				? designTokens.colors.neutral[100]
				: designTokens.colors.neutral[50],
			borderWidth: 1,
			borderColor: error
				? designTokens.colors.semantic.error
				: isFocused
					? designTokens.colors.primary[500]
					: designTokens.colors.neutral[300],
			borderRadius: designTokens.borderRadius.md,
		};

		const inputStyle = {
			flex: 1,
			fontSize: designTokens.typography.fontSize.base,
			color: disabled
				? designTokens.colors.neutral[400]
				: designTokens.colors.neutral[900],
		};

		const helperStyle = {
			fontSize: designTokens.typography.fontSize.xs,
			color: error
				? designTokens.colors.semantic.error
				: designTokens.colors.neutral[500],
			marginTop: designTokens.spacing.xs,
		};

		return (
			<View style={containerStyle}>
				{/* Label */}
				{label && (
					<Text style={labelStyle}>
						{label}
						{required && (
							<Text style={{ color: designTokens.colors.semantic.error }}>
								{" "}
								*
							</Text>
						)}
					</Text>
				)}

				{/* Input */}
				<View style={inputWrapperStyle}>
					<TextInput
						ref={ref}
						style={inputStyle}
						keyboardType={getKeyboardType()}
						secureTextEntry={type === "password" && !showPassword}
						autoCapitalize={type === "email" ? "none" : "sentences"}
						autoCorrect={type === "email" ? false : true}
						editable={!disabled}
						onFocus={() => setIsFocused(true)}
						onBlur={() => setIsFocused(false)}
						placeholderTextColor={designTokens.colors.neutral[400]}
						{...props}
					/>

					{/* Password toggle */}
					{type === "password" && (
						<TouchableOpacity
							onPress={() => setShowPassword(!showPassword)}
							style={{ padding: 4 }}
						>
							<Text style={{ color: designTokens.colors.primary[500] }}>
								{showPassword ? "Hide" : "Show"}
							</Text>
						</TouchableOpacity>
					)}
				</View>

				{/* Helper text */}
				{(error || helperText) && (
					<Text style={helperStyle}>{error || helperText}</Text>
				)}
			</View>
		);
	}
);
