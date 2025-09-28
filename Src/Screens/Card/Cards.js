import { View, Text, StyleSheet,  } from 'react-native'
import React from 'react'
import CustomInput from '../../Components/CustomInput/CustomInput'


export default function Card() {
    return (
        <View style = {styles.container}>
            <Text>Buy</Text>
            <Text>Sell</Text>
            <Text>Bank Card</Text>
            
            <CustomInput />
            <Text>CryptoCurrency</Text>
            <CustomInput />
            <Text>1</Text>
            <Text>2</Text>
            <Text>3</Text>
            <Text>4</Text>
            <Text>5</Text>
            <Text>6</Text>
            <Text>7</Text>
        </View>
    )

}
const styles = StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: 'center',
            alignContent: 'center',

        }
    }) 
