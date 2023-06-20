import { View, Text, TextInput, Pressable } from 'react-native'
import React from 'react'
import { StyleSheet } from 'react-native'
import { styles } from './Style'
import Login from '../Login/Login'
import CustomButton from '../../Components/CustomButton'
import CustomInput from '../../Components/CustomInput/CustomInput'


export default function Register() {




    const gottoLogin = () => {
        navigation.navigate("Login")
    }


    return (
        <View style={styles.container}>
            <Text style={styles.text}>Create Account</Text>
            <CustomInput placeholder='Username' />
            <CustomInput placeholder='email' />
            <CustomInput placeholder='password' />
            <CustomInput placeholder='Repeat Password' />
            <Text style={styles.terms}>By regisering you confirm that you accept our Terms and conditions </Text>

            <CustomButton text='Register' bgColor='blue'/>

            
            {/* <CustomButton
                text='Already have an account? LOG IN'
                bgColor="#E7EAF4"
            /> */}



        </View>
    )
}