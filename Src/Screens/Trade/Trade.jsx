import { Dimensions, View, Text, image, Image, SafeAreaView } from 'react-native'
import React from 'react'
import Coin from '../../../assets/Data/crypto.json'
import { styles } from './Styles'
import { Ionicons, EvilIcons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import CoinHeader from '../../Components/CoinHeader2';
import SearchBar from './Components/search';



export default function Search() {

    const {
        image: { small },
        name,
        prices,
        market_data: { market_cap_rank, current_price, price_change_percentage_24h },
        symbol,

    } = Coin
    const percentageColor = price_change_percentage_24h < 0 ? '#ea3943' : '#16c784'

    const screenWidth = Dimensions.get("window").width;


    return (
      <SafeAreaView >
        <SearchBar />
        <View>
          <Text>tra</Text>
        </View>
      </SafeAreaView>
    );
}