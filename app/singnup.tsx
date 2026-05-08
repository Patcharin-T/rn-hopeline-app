import { router } from "expo-router";
import React from "react";
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function singnup() {
  return (
    <View style={styles.container}>
      {/* ส่วนของ Logo */}
      <View style={styles.imgBox}>
        <Image
          source={require("../assets/images/logo.png")}
          style={styles.imglogo}
        />
      </View>
      //ส่วนของข้อความหัวข้อ
      <Text style={styles.txtheader}>Create your Account</Text>
      //ส่วนของช่องกรอกข้อมูล
      <View style={styles.inputBox}>
        <TextInput
          style={styles.empwInput}
          placeholder="Email"
          placeholderTextColor="#777"
        />

        <TextInput
          style={styles.empwInput}
          placeholder="Password"
          placeholderTextColor="#777"
          secureTextEntry={true}
        />
        <TextInput
          style={styles.empwInput}
          placeholder="Comfirm Password"
          placeholderTextColor="#777"
          secureTextEntry={true}
        />
      </View>
      //ส่วนของปุ่ม Signin
      <TouchableOpacity style={styles.btsignin}>
        <Text style={styles.txtsignin}>Sign In</Text>
      </TouchableOpacity>
      //เส้นแบ่ง
      <View style={styles.line} />
      //ส่วนของ Or sign up with
      <Text style={styles.txtsignup2}>Or Sign up with</Text>
      //ส่วนของรูปภาพSocial media
      <View style={styles.socialIconsContainer}>
        <Image
          source={require("../assets/images/google.png")}
          style={styles.socialIcon}
        />
        <Image
          source={require("../assets/images/facebook.png")}
          style={styles.socialIcon}
        />
        <Image
          source={require("../assets/images/twitter.png")}
          style={styles.socialIcon}
        />
      </View>
      //ส่วนของข้อความSign In
      <Text style={styles.txtsignin3}>
        {" "}
        Already have an account?{" "}
        <Text style={styles.linksignin} onPress={() => router.push("/signin")}>
          Sign In
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  linksignin: {
    color: "#3a074b",
    fontFamily: "Kanit_700Bold",
  },
  txtsignin3: {
    color: "#3a074b",
    fontSize: 16,
    fontFamily: "Kanit_400Regular",
    textAlign: "center",
    paddingVertical: 15,
  },
  socialIcon: {
    width: 50,
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 25,
    backgroundColor: "#fff",
    padding: 10,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,

    elevation: 8,
  },
  socialIconsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 30,
    marginVertical: 20,
    //paddingHorizontal: 30,
  },
  txtsignup2: {
    color: "#3a074b",
    fontSize: 16,
    fontFamily: "Kanit_400Regular",
    textAlign: "center",
    paddingVertical: 15,
  },
  line: {
    height: 1, //ความหนาของเส้น
    backgroundColor: "#ccc",
    width: "60%", //ความยาวของเส้น
    alignSelf: "center", //จัดเส้นให้อยู่ตรงกลาง
    marginVertical: 40, //ระยะห่างด้านบนและล่างของเส้น
  },
  txtsignin: {
    color: "#ffffff",
    fontSize: 16,
    fontFamily: "Kanit_400Regular",
    textAlign: "center",
    paddingVertical: 15,
  },
  btsignin: {
    backgroundColor: "#3a074b",
    borderRadius: 15,
    marginHorizontal: 30,
    marginTop: 20,
  },
  txtfgp: {
    fontSize: 14,
    fontFamily: "Kanit_400Regular",
    color: "#3a074b",
    textAlign: "right",
    paddingHorizontal: 30,
    paddingTop: 10,
  },
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingTop: 50,
  },

  imgBox: {
    alignItems: "center",
  },

  imglogo: {
    width: 250,
    height: 250,
    borderRadius: 40,
  },

  txtheader: {
    fontSize: 20,
    fontFamily: "Kanit_700Bold",
    color: "#3a074b",
    marginLeft: 35,
    marginBottom: 20,
  },

  inputBox: {
    paddingHorizontal: 30,
    gap: 15,
  },

  empwInput: {
    backgroundColor: "#f1f1f1",
    height: 55,
    borderRadius: 15,
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#3a074b",
    fontFamily: "Kanit_400Regular",
  },
});
