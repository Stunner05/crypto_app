import { View, Text, StyleSheet } from "react-native";
import React from "react";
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
import { SafeAreaView } from "react-native";


const Settings = ({ navigation }) => {
  const { width, height } = Dimensions.get("window");

  const SIZE = 24;

  const goToSettings = () => {
    console.log("settings");
    // navaigation.navigate()
  };
  const goToHistory = () => {
    console.log("settings");
    // navaigation.navigate()
  };
  const goToSecurity = () => {
    console.log("settings");
    // navaigation.navigate()
  };
  const goToSupport = () => {
    console.log("settings");
    // navaigation.navigate()
  };
  const goToReferrals = () => {
    console.log("settings");
    // navaigation.navigate()
  };
  const goToReportProblem = () => {
    console.log("settings");
    // navaigation.navigate()
  };
  const goToAppInfo = () => {
    console.log("settings");
    // navaigation.navigate()
  };
  const goToLogout = () => {
    console.log("Logout");
    // navaigation.navigate()
    // navaigation.navigate("SignUp")
  };

  const slides = [
    { icon: "history", text: "History", actions: goToHistory },
    { icon: "security", text: "Security", actions: goToSecurity },
    { icon: "settings", text: "Settings", actions: goToSettings },
    { icon: "support-agent", text: "Support Center", actions: goToSupport },
    { icon: "people", text: "Referrals", actions: goToReferrals },
  ];

  // const slides2 = [
  //   { icons: "", text: "Terms of service", actions: },
  //   { icons: "info-outline", text: "App info", actions: },
  //   { icons: "web", text: "Website", actions: },
  // ];

  const actionItems = [
    {
      icon: "outlined-flag",
      text: "Report a problem",
      actions: goToReportProblem,
    },
    { icon: "info-outline", text: "App info", actions: goToAppInfo },
    { icon: "logout", text: "Log out", actions: goToLogout },
  ];

  const [currentSlide, setCurrentSlide] = React.useState(0);

  const renderIconsItems = ({ icon, text, actions }) => {
    const lineColor =
      currentSlide == actionItems.length - 1 ? StyleSheet.hairlineWidth : 0;

    return (
      <TouchableOpacity
        style={{
          flexDirection: "row",
          paddingHorizontal: 20,
          marginBottom: 10,
          justifyContent: "space-between",
          borderBottomColor: "rgba(158, 150, 150, .5)",
          borderBottomWidth: StyleSheet.hairlineWidth,
          padding: 16,
          color: "blue",
          // borderColor: 'rgba(158, 150, 150, .5)'

          //   paddingVertical: 20
        }}
        onPress={actions}
      >
        <View style={{ height: 20 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <MaterialIcons name={icon} size={19} color="blue" />
            <Text
              style={{
                marginLeft: 30,
                fontWeight: 300,
                fontSize: 15,
                lineHeight: 16,

                // borderBottomColor: "grey",
              }}
            >
              {text}
            </Text>
          </View>
        </View>

        {/* last icon  */}

        <View>
          <MaterialIcons name="arrow-forward-ios" size={13} color="black" />
        </View>
      </TouchableOpacity>
    );
  };

  // Top blue background

  const TopImageabckground = () => {
    return (
      <View
        style={{
          backgroundColor: "#072ac8",
          width: "100%",
          height: height * 0.2,
          marginBottom: 7,
        }}
      >
        {/* user Email */}

        <View
          style={{
            marginBottom: 8,
            marginTop: 19,
            margin: 15,
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <EvilIcons name="user" size={24} color="#fff" />
            <Text style={style.Text}>Official_Presh</Text>
          </View>
          <Text style={{ color: "white" }}>Akintobiprecious@gmail.com</Text>
        </View>

        {/* Hanging Section */}

        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            bottom: -30,
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              height: 100,
              width: "93%",

              borderRadius: 10,
              flexDirection: "row",
            }}
          >
            {/* the four items  */}

            <View style={style.iconContainer}>
              <View style={[style.texts, style.flexCenter]}>
                <TouchableOpacity>
                  <MaterialIcons
                    name="add-alert"
                    size={SIZE}
                    color="blue"
                    style={style.innerIcon}
                  />
                  <Text style={style.title}>Alerts</Text>
                </TouchableOpacity>
              </View>

              <View style={[style.texts, style.flexCenter]}>
                <TouchableOpacity>
                  <PaymentIcon
                    name="payment"
                    size={SIZE}
                    color="blue"
                    style={style.innerIcon}
                  />
                  <Text style={style.title}>Payments</Text>
                </TouchableOpacity>
              </View>

              <View style={[style.texts, style.flexCenter]}>
                <TouchableOpacity>
                  <FontAwesome5
                    name="address-book"
                    size={SIZE}
                    color="blue"
                    style={style.innerIcon}
                  />
                  <Text style={style.title}>Addrress Book</Text>
                </TouchableOpacity>
              </View>

              <View
                style={[style.texts, style.flexCenter, { borderRightWidth: 0 }]}
              >
                <TouchableOpacity>
                  <MaterialCommunityIcons
                    name="shield-check"
                    size={SIZE}
                    color="blue"
                    style={style.innerIcon}
                  />
                  <Text style={style.title}>Verification</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const FirstSettings = () => {
    return (
      <View style={{ paddingHorizontal: 20 }}>
        <View
          style={{
            height: height * 0.4,
            width: width * 0.9,
            backgroundColor: "#fff",
            marginTop: 70,
            borderRadius: 20,
            marginBottom: 10,
          }}
        >
          {slides.map((item, index) => (
            <React.Fragment key={index}>
              {renderIconsItems(item)}
            </React.Fragment>
          ))}
        </View>

        {/* middle settings  */}
        <View
          style={{
            // backgroundColor: "grey",
            paddingLeft: 20,
            opacity: 0.5,
            borderRadius: 20,
            position: "relative",
            bottom: -15,
            height: 30,
          }}
        >
          <View>
            <Text>Others</Text>
          </View>
        </View>

        {/* Next settings  */}
        <View
          style={{
            height: height * 0.25,
            width: width * 0.9,
            backgroundColor: "#fff",
            marginTop: 18,
            borderRadius: 20,
            marginBottom: 10,
          }}
        >
          {actionItems.map((item, index) => (
            <React.Fragment key={index}>
              {renderIconsItems(item)}
            </React.Fragment>
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={style.container}>
      <ScrollView>
        <TopImageabckground />
        <FirstSettings />
      </ScrollView>
    </SafeAreaView>
  );
};

style = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent:'center',
    // backgroundColor: ""
  },
  lastAction: {},
  Text: {
    color: "#fff",
    fontSize: 20,
    fontWeight: 400,
    paddingLeft: 5,
  },

  text: {
    margin: 20,
    color: "black",
    fontSize: 17,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "grey",
  },
  title: {
    marginTop: 20,
  },
  iconContainer: {
    flexDirection: "row",
    // backgroundColor: "#fff",
    // margin: 20,
    width: "100%",
    // borderWidth: 1,
    // height: 70,
    // marginTop: 200,
    // marginRight: 10,
    // maxWidth: '80%',
    // padding: 10,
    fontWeight: "bold",
    // borderRadius: 5,
    alignItems: "center",
    paddingHorizontal: 1,

    justifyContent: "center",
    // backgroundColor: "#F5F5F5",
    marginBottom: 5,
    marginHorizontal: -10,

    // alignContent: "flex-start",
    // flex: 1,
  },
  innerIcon: {
    alignSelf: "center",
    marginRight: 3,
    marginBottom: 10,
  },
  texts: {
    borderRightWidth: 0.2,
    borderRightColor: "rgba(158, 150, 150, .5)",
    // marginleft: -10,
    // padding:
    flex: 1,
    // width: "100%",
    justifyContent: "space-evenly",
    alignContent: "flex-start",
    // marginHorizontal: 5
    // margin: 10,
  },
  title: {
    color: "black",
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 3,
    justifyContent: "center",
    marginLeft: 5,
  },
  Verifytext: {
    borderRightWidth: 0,
    // padding:
    flex: 1,
    justifyContent: "space-between",
    alignContent: "center",
  },
  flexCenter: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
  },
  midContainer: {
    borderWidth: 1,
    borderBottomWidth: StyleSheet.hairlineWidth,
    // backgroundColor: "#FFFAFA",
  },
});

export default Settings;
