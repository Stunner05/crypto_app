import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Dimensions } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import { ScrollView } from "react-native";
import { EvilIcons } from "@expo/vector-icons";
import PaymentIcon from "@expo/vector-icons/MaterialIcons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons";
import { Image } from "react-native";
import { FlatList } from "react-native";
import CoinItem from "../../Components/CoinItem";
// import Wallet from "./Wallet/Wallet";
import Trend from "../TrendingCoin/Trend";
import Header from "../../Components/Header/Header";

// import { SIZES, COLORS } from "../Constants";

const HomeScreenCrypto = ({ marketCoin }) => {
  const { width, height } = Dimensions.get("window");

  const actionItems = [
    { icons: "plus", text: "add", actions: "Add" },
    { icons: "arrowdown", text: "Receive", actions: "receive" },
    { icons: "tago", text: "Buy", actions: "buy" },
    { icons: "swap", text: "Swap", actions: "exchange" },
  ];

  const renderIconsItems = ({ icons, text, actions }) => {
    return (
      <View
        style={{
          marginHorizontal: 15,
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: "blue",
            width: 50,
            justifyContent: "center",
            alignItems: "center",
            padding: 15,
            borderRadius: 35,
          }}
        >
          <AntDesign name={icons} size={20} color="white" />
        </TouchableOpacity>
        <Text>{text}</Text>
      </View>
    );
  };

  const RenderBalance = () => {
    return (
      <View style={{ margin: 10 , backgroundColor: "#fff"}}>
        <Text style={styles.markText}>Your Balance</Text>

        <View
          style={{
            height: height * 0.3,
            backgroundColor: "blue",
            width: "100%",
            height: 200,
            borderRadius: 30,
          }}
        >
          <View
            style={{ padding: 20, flexDirection: "column", height: "100%" }}
          >
            <View style={{ flexDirection: "column" }}>
              <Text style={styles.balStyle}>$23,156</Text>
              <Text style={{ color: "#fff" }}>7.89 ETH</Text>
            </View>

            <View style={{ marginTop: "auto", flexDirection: "row" }}>
              <Text style={{ color: "#fff" }}>+1,200%</Text>
              <Text style={{ color: "#fff", marginLeft: "auto" }}>+1,200%</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  //   four actions

  const RenderActions = () => {
    return (
      <View
        style={{
          alignItems: "center",
          justifyContent: "space-evenly",
          height: 100,
          maxWidth: width,
          backgroundColor: "#fff",
        }}
      >
        <View style={{ flexDirection: "row", width: width * 0.95 }}>
          {actionItems.map((item, index) => (
            <React.Fragment key={index}>
              {renderIconsItems(item)}
            </React.Fragment>
          ))}
        </View>
      </View>
    );
  };

  const renderMarketTrend = () => {
    return (
      <View style={{ paddingHorizontal: 15 }}>
        <Text style={styles.markText}>Market Trends</Text>
      </View>
    );
  };

  const RenderAllFavorites = ({ item }) => {
    return <FlatList data={cryptocurrencies} renderItem={renderMarketTrend} />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <RenderActions />
      {/* < Wallet /> */}
      <Trend />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  title: {
    color: "black",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 3,
  },
  text: {
    marginRight: 5,
    color: "black",
  },
  coinContainer: {
    flexDirection: "row",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#282828",
    padding: 15,
  },
  rank: {
    fontWeight: "bold",
    color: "white",
    // borderR
  },
  rankContainer: {
    fontWeight: "bold",
    color: "white",
    marginRight: 5,
    backgroundColor: "grey",
    paddingHorizontal: 5,
    borderRadius: 5,
    // borderR
  },
  balStyle: {
    color: "#fff",
    fontSize: 30,
  },
  markText: {
    fontSize: 25,
    marginBottom: 10,
    fontSize: 25,
    fontWeight: 500,
  },
});

export default HomeScreenCrypto;
