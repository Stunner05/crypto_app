// import "./SearchBar.css";

import React, { Component } from 'react'
import { Text, View, StyleSheet, TextInput, Button, TouchableOpacity } from 'react-native'
import Icon from "react-native-vector-icons/FontAwesome";

const SearchBar = () => {
	return (
		<View style={styles.container}>
			<View style={styles.searchContainer}>
				<Icon name="search" size={20} color="#666" style={styles.icon} />
				<TextInput
					style={styles.searchBar}
					placeholder="Search Coins, Exhchanges"
					placeholderTextColor="#888"
				/>
			</View>

			<View>
				<Text>Recently searched</Text>
			</View>

			<View>
				<Text>Coin Highlights</Text>
				<View>
					<TouchableOpacity>
						<Text>Trending</Text>
					</TouchableOpacity>
					<TouchableOpacity>
						<Text>Trending</Text>
					</TouchableOpacity>
					<TouchableOpacity>
						<Text>Trending</Text>
					</TouchableOpacity>
					<TouchableOpacity>
						<Text>Trending</Text>
					</TouchableOpacity>
				</View>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		justifyContent: "center",


		alignItems: "center",
		width: "100%",
	},
	searchBar: {
		width: "90%",
		height: 100,
		fontSize: 18,
		padding: 10,
		backgroundColor: "transparent",
	},
	searchContainer: {
		display: "flex",
		flexDirection: "row",
		alignItems: "center",
		borderWidth: 1,
		borderRadius: 8,
		borderColor: "#ccc",
	},
});
export default SearchBar;
