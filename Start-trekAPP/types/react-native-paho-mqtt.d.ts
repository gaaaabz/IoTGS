declare module "react-native-paho-mqtt" {
  export class Client {
    constructor(options: {
      uri: string;
      clientId: string;
      storage: {
        setItem: (key: string, item: any) => void;
        getItem: (key: string) => any;
        removeItem: (key: string) => void;
      };
    });

    connect(): Promise<void>;
    disconnect(): Promise<void>;
    subscribe(topic: string): Promise<void>;
    send(message: Message): void;

    on(event: "messageReceived", handler: (msg: Message) => void): void;
    on(event: "connectionLost", handler: () => void): void;
  }

  export class Message {
    payloadString: string;
    destinationName: string;
    constructor(payload: string);
  }
}
