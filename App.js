import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import IntroScreen from "./src/screens/IntroScreen";
import ModeSelectScreen from "./src/screens/ModeSelectScreen";
import NameSetupScreen from "./src/screens/NameSetupScreen";

import RiskItGame from "./src/screens/RiskItGame";
import GameTwo from "./src/screens/GameTwo";
import GameThree from "./src/screens/GameThree";
import GameFour from "./src/screens/GameFour";
import GameFive from "./src/screens/GameFive";
import SpinTheBottleScreen from "./src/screens/SpinTheBottleScreen";
import RingAndFireOnline from "./src/screens/RingAndFireOnline";
import { PremiumProvider } from "./src/context/PremiumContext";

import { ensureUser } from "./firebase";

const Stack = createNativeStackNavigator();

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
  (async () => {
    const res = await ensureUser();

    if (res.hasName) {
      setInitialRoute("Intro");
    } else {
      setInitialRoute("NameSetup");
    }
  })();
}, []);

  if (!initialRoute) return null;

  return (
    <PremiumProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{ headerShown: false }}
        >
          {/* CORE */}
          <Stack.Screen name="NameSetup" component={NameSetupScreen} />
          <Stack.Screen name="Intro" component={IntroScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />

          {/* MODE SELECT */}
          <Stack.Screen name="ModeSelect" component={ModeSelectScreen} />

          {/* GAMES */}
          <Stack.Screen name="RiskItGame" component={RiskItGame} />
          <Stack.Screen name="GameTwo" component={GameTwo} />
          <Stack.Screen name="GameThree" component={GameThree} />
          <Stack.Screen name="GameFour" component={GameFour} />
          <Stack.Screen name="GameFive" component={GameFive} />

          <Stack.Screen
            name="SpinTheBottle"
            component={SpinTheBottleScreen}
          />

          {/* ONLINE */}
          <Stack.Screen
            name="RingAndFireOnline"
            component={RingAndFireOnline}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PremiumProvider>
  );
}
