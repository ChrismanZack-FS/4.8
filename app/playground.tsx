import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function PlaygroundPage() {
	return (
		<ScrollView style={styles.container}>
			<View style={styles.content}>
				<Text style={styles.title}>Design System Playground</Text>
				<Text style={styles.description}>
					This is where you can experiment with and showcase your design system
					components. Test different configurations, states, and combinations
					here.
				</Text>

				<View style={styles.section}>
					<Text style={styles.sectionTitle}>Component Testing Area</Text>
					<Text style={styles.sectionDescription}>
						Import and test your components here to see how they work together.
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
		fontSize: 28,
		fontWeight: "bold",
		marginBottom: 16,
	},
	description: {
		fontSize: 16,
		lineHeight: 24,
		marginBottom: 32,
		opacity: 0.8,
	},
	section: {
		backgroundColor: "#f5f5f5",
		padding: 16,
		borderRadius: 8,
		marginBottom: 16,
	},
	sectionTitle: {
		fontSize: 18,
		fontWeight: "600",
		marginBottom: 8,
	},
	sectionDescription: {
		fontSize: 14,
		opacity: 0.7,
	},
});
