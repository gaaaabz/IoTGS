Resumo
------
IoTGS é uma solução composta por uma aplicação estilo wiki chamada "Start-Trek" que registra empregos que existiram, existem e podem existir no futuro. Usuários podem comentar, deixar opiniões e compartilhar experiências para enriquecer o acervo. Como parte do projeto de IoT, foi criado um circuito com um sensor LDR (sensor de luminosidade) que altera o tema do site conforme a luminosidade ambiente.

O repositório contém:
- Backend em Java (API e lógica do servidor)
- Frontend (web) e/ou app móvel em React / React Native
- Projeto de simulação Wokwi do circuito com LDR
- Fluxo Node-RED (opcional) para processamento/roteamento de dados IoT

Observação importante
--------------------
Para que o aplicativo funcione corretamente, é necessário executar todos os componentes exceto o Node-RED (Node-RED é fornecido apenas para cenários onde queira fazer roteamento ou transformações extras).


Requisitos
----------
- Java JDK 11+ (ou versão compatível com seu projeto Java)
- Maven ou Gradle (dependendo da configuração do backend)
- Node.js 16+ e npm ou yarn
- React Native toolchain (Android Studio / Xcode) para rodar o app móvel nativo, ou Expo se o projeto usar Expo
- Navegador moderno para o frontend web
- Wokwi (web) para simular o circuito LDR, ou hardware real (ESP32/Arduino) se desejar
- (Opcional) Node-RED e MQTT broker (ex.: Mosquitto) se for usar integrações via MQTT/fluxos

Instalação e execução (passo a passo)
------------------------------------

1) Backend (Java)
- Entre na pasta do backend:
  - cd backend/
- Instale dependências e rode:
  - Se Maven:
    - mvn clean install
    - mvn spring-boot:run
    - ou: java -jar target/*.jar
  - Se Gradle:
    - ./gradlew build
    - ./gradlew bootRun
- Variáveis de ambiente:
  o acesso para o banco oracle será fornecido no arquivo zip da entrega

2) App móvel (React native)
- Entre na pasta do app:
- Instale dependências:
  - npm install  (ou yarn)
- Rode em modo desenvolvimento:
  - npx expo start  
- Acesse o servidor local apertando o digito w do no terminal

4) Simulação do sensor LDR (Wokwi) — recomendado para desenvolvimento
- Abra o projeto wokwi/ no site do Wokwi (ou importe o arquivo .wokwi.json) e rode o projeto.

Node-RED
-------------------
- Uso típico:
  - Instalar Node-RED
  - rode o comando "node-red" no cmd
  - acesse o servidor local
  - Importar fluxo (arquivo .json)
  - Conectar ao broker MQTT ou ao endpoint HTTP do backend
  - acesse adicione /ui ao link para acessar o dashboard
- Observação: o app funciona sem o Node-RED; só use se precisar de processamento adicional.

