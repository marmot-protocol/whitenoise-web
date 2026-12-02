# Conexão

**Resultado:** O White Noise volta a alcançar os relays, então as mensagens podem ser enviadas e chegar.

A maioria dos problemas de conexão vem da rede do dispositivo, de uma VPN ou proxy, ou de um relay inacessível. As etapas abaixo verificam cada um deles. A criptografia protege suas mensagens em qualquer rede, mas os operadores de relays ainda podem ver detalhes da conexão, como seu endereço IP.

## Diagnosticar

1. Confira se o dispositivo tem acesso à internet testando outro app.
2. Troque de rede, por exemplo de Wi-Fi para dados móveis, para ver se uma das redes bloqueia os relays.
3. Se você usa uma VPN ou proxy, faça um teste com a VPN ou o proxy em uso e outro sem, se isso for seguro para você. Algumas VPNs bloqueiam conexões com relays, e algumas redes só funcionam por meio de uma.
4. Revise as [configurações de relays](/docs/settings/relays) se os convites falharem. As alterações em **Onde publico** e **Onde recebo** ajudam as pessoas a alcançar você, enquanto as conversas existentes mantêm os relays atuais. Alterar apenas a lista da sua conta não redireciona um grupo existente.
5. Executar seu próprio relay Nostr compatível dá a você o controle desse servidor. As cópias mantidas em outros relays ficam fora do seu controle.
6. Para um agente, confira se o computador que executa o conector tem acesso à rede e se o conector está em execução.

## Resultado esperado

Quando a conexão se recuperar, confira as mensagens pendentes e tente de novo as que estiverem marcadas como falhas. Confirme a entrega com o destinatário; veja [Problemas de entrega](/docs/troubleshooting/delivery).

## Escalonamento

Informe a versão, a plataforma, o tipo de rede, se uma VPN estava ligada e os relays envolvidos. Os endereços de relays podem revelar informações sobre você, então compartilhe-os somente onde se sentir à vontade.
