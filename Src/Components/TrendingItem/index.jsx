import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { styles } from "./Styles";
import trendingCrypto from "../../../assets/Data/trendingCrypto.json";


export default function TrendingItem({ marketCoins }) {
  const {
    name,
    // current_price,
    market_cap_rank,
    market_cap_btc,
    symbol,
    thumb,
    data: {
      price_change_percentage_24h: { usd },
      price,
      market_cap,
    },
  } = marketCoins;

  const percentageColor = usd < 0 ? "#ea3943" : "#16c784";

  const normalizeMarketCap = () => {
    if (market_cap > 1_000_000_000_000) {
      return `${Math.floor(market_cap / 1_000_000_000_000)} T`;
    }
    if (market_cap > 1_000_000_000) {
      return `${Math.floor(market_cap / 1_000_000_000)} B`;
    }
    if (market_cap > 1_000_000) {
      return `${Math.floor(market_cap / 1_000_000)} M`;
    }
    if (market_cap > 1_000) {
      return `${Math.floor(market_cap / 1_000)} k`;
    }
    return market_cap;
  };

  return (
    <View style={styles.coinContainer}>
      <Image
        source={{ uri: thumb }}
        style={{
          height: 50,
          width: 50,
          marginRight: 10,
          alignSelf: "center",
          resizeMode: "contain",
        }}
      />
      <View>
        <Text style={styles.title}>{name}</Text>
        <View style={{ flexDirection: "row" }}>
          <View style={styles.rankContainer}>
            <Text style={styles.rank}>{market_cap_rank}</Text>
          </View>
          <Text style={styles.text}>{symbol.toUpperCase()}</Text>
          <AntDesign
            name={usd < 0 ? "caretdown" : "caretup"}
            size={13}
            color={percentageColor}
            style={{ alignSelf: "center", marginRight: 5 }}
          />
          <Text style={{ color: percentageColor }}>{usd.toFixed(2)}%</Text>
        </View>
      </View>
      <View style={{ marginLeft: "auto", alignItems: "flex-end" }}>
        <Text style={styles.title}>{price}</Text>
        <Text style={{ color: "black" }}>
          Mcap {normalizeMarketCap(market_cap)}
        </Text>
      </View>
    </View>
  );
}
