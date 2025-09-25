import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ComponentShowcasePage() {
	const { components } = useLocalSearchParams();

	return (
		<ScrollView style={styles.container}>
			<View style={styles.content}>
				<Text style={styles.title}>
					{components ? `${components} Component` : "Component Showcase"}
				</Text>

				<Text style={styles.description}>
					This is a dynamic route for showcasing individual components from your
					design system.
				</Text>

				{components && (
					<View style={styles.componentInfo}>
						<Text style={styles.componentName}>Component: {components}</Text>
						<Text style={styles.componentDescription}>
							This page would display the "{components}" component with various
							props, states, and examples.
						</Text>
					</View>
				)}

				<View style={styles.placeholder}>
					<Text style={styles.placeholderText}>
						Component examples and documentation will be displayed here
					</Text>
				</View>
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	content: {
		padding: 20,
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 16,
	},
	description: {
		fontSize: 16,
		lineHeight: 24,
		marginBottom: 24,
		opacity: 0.8,
	},
	componentInfo: {
		backgroundColor: "#e3f2fd",
		padding: 16,
		borderRadius: 8,
		marginBottom: 24,
	},
	componentName: {
		fontSize: 18,
		fontWeight: "600",
		marginBottom: 8,
		color: "#1976d2",
	},
	componentDescription: {
		fontSize: 14,
		opacity: 0.8,
	},
	placeholder: {
		backgroundColor: "#f5f5f5",
		padding: 32,
		borderRadius: 8,
		alignItems: "center",
		justifyContent: "center",
		minHeight: 200,
	},
	placeholderText: {
		fontSize: 16,
		opacity: 0.6,
		textAlign: "center",
	},
});
