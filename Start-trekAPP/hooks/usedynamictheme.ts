import { Client, Message } from "react-native-paho-mqtt";
import { useEffect, useState } from 'react';

export function useDynamicTheme() {
  const [ldrValue, setLdrValue] = useState(0);
  const [themeMode, setThemeMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const client = new Client({
      uri: "ws://broker.hivemq.com:8000/mqtt",
      clientId: "expo_" + Math.random(),
      storage: {
        setItem: () => null,
        getItem: () => null,
        removeItem: () => null,
      },
    });
    

    client.on("connectionLost", () => console.log("Disconnected"));
    client.on("messageReceived", (msg: Message) => {
      const value = Number(msg.payloadString);
      setLdrValue(value);
      setThemeMode(value < 1500 ? "dark" : "light");
    });

    client.connect()
    .then(() => {
      console.log("MQTT Connected!");
      return client.subscribe("sensor/ldr");
    })
    .catch((err) => console.log("MQTT ERROR:", err));

  }, []);

  return { themeMode, ldrValue };
}
