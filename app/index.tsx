import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function HomePage() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Welcome to Portfolio</Text>
			<Text style={styles.subtitle}>
				This is the main landing page of your design system portfolio
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		padding: 20,
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 16,
		textAlign: "center",
	},
	subtitle: {
		fontSize: 16,
		textAlign: "center",
		opacity: 0.7,
	},
});
