import {
  Kanit_400Regular,
  Kanit_700Bold,
  useFonts,
} from "@expo-google-fonts/kanit";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
{
  /*นำเข้าฟ้อนที่ต้องการใช้จากGoogle*/
}
{
  /*ใช้สั่งทำบางอย่างเมื่อcomponentโหลดเสร็จ*/
}

export default function RootLayout() {
  //โหลดGoogle font ที่ติดตั้งไว้
  const [fontsLoaded] = useFonts({
    Kanit_400Regular,
    Kanit_700Bold,
  });

  useEffect(() => {
    if (!fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }
  //-------------------------------------------
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen
        name="signin"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="singnup"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
