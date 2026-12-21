# Notificações

**Resultado:** Novas mensagens disparam um alerta enquanto o White Noise roda em segundo plano.

As notificações são apenas alertas. A falta de um alerta não significa que uma mensagem falhou, e um alerta não prova a entrega.

## Diagnosticar

1. Abra o White Noise e procure a mensagem esperada. Se ela aparecer, concentre-se nas configurações de alertas abaixo. Se estiver faltando, verifique também a [entrega de mensagens](/docs/troubleshooting/delivery).
2. Confira se o seu sistema operacional permite notificações do White Noise. Você gerencia essa permissão nas configurações do sistema do dispositivo. No Android, **Configurações > Notificações > Entrega e bateria** mostra **Permissão de notificações** como Permitida ou Bloqueada em **Controles do Android**, e **Configurações de notificação do Android**, na tela Notificações, abre a página do sistema.
3. Verifique as condições em segundo plano. Economia de bateria, economia de dados, modos de foco e restrições de apps em segundo plano podem atrasar ou ocultar alertas. No Android, **Configurações > Notificações > Entrega e bateria** mostra se os alertas chegam por **Push** ou **Local**, e a **Política da bateria** como Otimizada, Sem restrições ou Restrita.
4. Confira se o dispositivo continua conectado em segundo plano. VPNs e redes restritivas podem bloquear os serviços dos quais os alertas dependem.
5. Verifique as configurações de silenciamento do chat (e as de menções, onde estiverem disponíveis). Veja Grupos para [Android](/docs/using/groups/android#notifications-and-disappearing-messages), [iOS](/docs/using/groups/ios#notifications-and-disappearing-messages), [macOS](/docs/using/groups/macos) ou [Linux](/docs/using/groups/linux).
6. Verifique as opções de entrega para [Android](/docs/using/notifications/android), [iOS](/docs/using/notifications/ios) ou [Linux](/docs/using/notifications/linux). As notificações push do celular têm seus próprios fluxos de dados, descritos na [política de privacidade](/privacy). No macOS, veja [Notificações](/docs/using/notifications/macos).
7. Mantenha o app instalado. Reinstalá-lo para corrigir os alertas pode excluir as conversas armazenadas no dispositivo.

## Resultado esperado

Com o app em segundo plano, uma mensagem de teste de um contato gera um alerta, e a mensagem está lá quando você abre o app.

## Escalonamento

Informe a versão do app, a plataforma, a versão do sistema operacional e quaisquer configurações que você alterou. Oculte as prévias de mensagens e os nomes de contatos nas capturas de tela.
