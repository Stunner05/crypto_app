import { View, Text, Pressable, StyleSheet, Touchable } from 'react-native'
import React from 'react'
import Settings from "@expo/vector-icons/Ionicons"
import SearchIcon from "@expo/vector-icons/Ionicons"
import { TouchableOpacity } from 'react-native'
import Search from '../../Screens/Trade/Trade'
import { useNavigation } from "@react-navigation/native";
import BottomTabNav from '../../Navigation/BottomTabNav'



export default function Header({navigation}) {
    // const navigation = useNavigation();
	const SIZE = 28;

	const goToSearch = () => {
		navigation.navigate("Search");
	};
	return (
		<View style={styles.body}>
			<Pressable style={styles.header} onPress={goToSearch}>
				<Settings resizeMode="contain" size={SIZE} name="md-settings" />
			</Pressable>
			{/* <Pressable>
                < SearchIcon size={SIZE} color= "black" />
            </Pressable> */}
			<View
				style={{
					flex: 1,
					alignItems: "center",
					justifyContent: "center",
					paddingTop: 15,
				}}
			>
				<View
					style={{
						width: "70%",
						height: "100%",
						backgroundColor: "#D3D3D3",
						alignItems: "center",
						justifyContent: "center",
						borderRadius: 20,
					}}
				>
					<Text style={{ fontSize: 30 }}>location</Text>
				</View>
			</View>
			<Pressable style={styles.header2}>
				<Settings size={SIZE} name="md-settings" />
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
    body: {
        flexDirection: "row",
        height: 50,
        // backgroundColor: "red"

    },
    header: {
        justifyContent: 'center',
        // paddingTop: 10,
        paddingLeft: 10,
    },
    header2: {
        justifyContent: 'center',
        // paddingTop: 10,
        paddingRight: 10,
    }
})