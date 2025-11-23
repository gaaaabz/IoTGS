import network
import time
from umqtt.simple import MQTTClient
from machine import Pin, ADC

SSID = "Wokwi-GUEST"
PASSWORD = ""

MQTT_BROKER = "broker.hivemq.com"
MQTT_PORT = 1883
MQTT_CLIENT_ID = "esp32_gabriel"
MQTT_TOPIC = b"sensor/ldr"

ldr = ADC(Pin(34))
ldr.atten(ADC.ATTN_11DB)

def wifi_connect():
    wifi = network.WLAN(network.STA_IF)
    wifi.active(True)
    wifi.connect(SSID, PASSWORD)

    print("Conectando ao WiFi...")
    while not wifi.isconnected():
        time.sleep(0.5)
        print(".", end="")
    print("\nWiFi conectado!")
    print(wifi.ifconfig())

def mqtt_connect():
    print("Conectando ao broker MQTT...")
    client = MQTTClient(MQTT_CLIENT_ID, MQTT_BROKER, port=MQTT_PORT)
    client.connect()
    print("Conectado ao broker MQTT!")
    return client

wifi_connect()
client = mqtt_connect()

while True:
    valor = ldr.read()
    payload = str(valor)

    client.publish(MQTT_TOPIC, payload)
    print("Enviado:", payload)

    time.sleep(1)
