import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, View } from "react-native";

export default function Index() {
  useEffect(() => {
    //ทำงานทุกครั้งที่หน้าจอถูกโหลด
    const timer = setTimeout(() => {
      router.replace("/signin"); //เปลี่ยนหน้าไปที่ input หลังจาก 3 วินาที
    }, 3000); //3000 มิลลิวินาที = 3 วินาที

    return () => {
      clearTimeout(timer);
    };
  }, []);
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/logo.png")}
        style={styles.imglogo}
      />
      <ActivityIndicator
        size="large"
        color="#ffff"
        style={styles.activityIndicator}
      />{" "}
      //แสดงวงกลมหมุนๆ เพื่อบอกว่ากำลังโหลดอยู่
    </View>
  );
}

const styles = StyleSheet.create({
  activityIndicator: {
    paddingTop: 20,
  },
  imglogo: {
    width: 350,
    height: 350,
    marginBottom: 20,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#3a074b",
  },
});
