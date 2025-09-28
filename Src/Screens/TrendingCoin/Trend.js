import { View, Text, StyleSheet } from "react-native";
import React from "react";
import trendingCrypto from "../../../assets/Data/trendingCrypto.json";
import { FlatList } from "react-native";
import TrendingItem from "../../Components/TrendingItem";
import cryptocurrencies from "../../../assets/Data/cryptocurrencies.json";

const Trend = () => {
  // console.log({coins});

  // console.log("hello")
  return (
    <View style={{ padding: 3 , backgroundColor: "#fff"}}>
      <View style={{ paddingHorizontal: 13 }}>
        <Text style={{ fontSize: 25, fontWeight: 500 }}>Market Trends</Text>
      </View>

      <FlatList
        data={trendingCrypto}
        renderItem={({ item }) => <TrendingItem marketCoins={item} />}
      />
    </View>
  );
};

export default Trend;
