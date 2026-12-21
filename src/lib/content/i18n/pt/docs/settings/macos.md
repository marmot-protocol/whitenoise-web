# Configurações do macOS

Abra **White Noise > Configurações…** ou pressione Command + vírgula. As configurações abrem na janela principal, com as páginas na barra lateral. Digite em **Buscar**, no alto da barra lateral, para encontrar uma configuração pelo nome.

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos).

O primeiro grupo de páginas reúne os ajustes da conta: **Perfil**, **Chaves do perfil**, **Dispositivos**, **Notificações**, **Aparência**, **Privacidade e segurança**, **Uso de dados**, **Relays** e **Agentes de IA**. O segundo reúne os ajustes do app: **Preferências**, **Suporte**, **Doar** e **Ferramentas de desenvolvedor**. **Dispositivos** só aparece quando a vinculação de dispositivos está disponível. **Eliminar perfil** e **Sair…** ficam na parte inferior da barra lateral, acima da versão e do número de compilação.

## Configurações da conta

- Em **Perfil** e **Chaves do perfil**, você encontra o perfil público, o npub e as opções de backup da chave privada. Veja [Seu perfil](/docs/using/profiles/macos) e [Faça backup e recupere sua conta](/docs/using/recovery/macos).
- Em **Dispositivos**, vincule este Mac aos outros dispositivos e confira os logins. Veja [Vincular este Mac a outro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device).
- Para configurar **Notificações**, veja [Notificações](/docs/using/notifications/macos).
- Em **Privacidade e segurança**, configure o conteúdo remoto, os usuários bloqueados, o diagnóstico e a exclusão dos dados do app. Veja [Configurações de privacidade e segurança](/docs/using/privacy/macos) e [Diagnóstico e logs locais do macOS](/docs/settings/macos/diagnostics).
- Em **Uso de dados**, configure a pasta de downloads, os limites de armazenamento e o cache de mídia. Veja [Mídia e downloads](/docs/using/media/macos#download-location-and-storage).

## Aparência

- Em **Aparência**, escolha **Sistema**, **Claro** ou **Escuro**.
- Em **Idioma**, **Sistema** usa o idioma do Mac. As outras opções mudam o idioma do White Noise imediatamente.
- Em **Reação com clique duplo**, escolha o emoji que o app adiciona quando você clica duas vezes em uma mensagem.

<figure><a href="/docs/macos/appearance.svg"><img src="/docs/macos/appearance.svg" alt="Configurações de Aparência no White Noise para macOS mostrando o tema Aparência, Idioma e Reação com clique duplo." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Aparência controla o tema, o idioma do app e a reação com clique duplo. Selecione a imagem para ampliar.</figcaption></figure>

## Preferências

**Inicialização**

- **Abrir o White Noise ao fazer login** abre a janela do White Noise quando você inicia a sessão no Mac. Se o macOS pedir aprovação, clique em **Abrir configurações de itens de início** e autorize o White Noise lá.
- Ao iniciar o app ou trocar de perfil, **Restaurar a última conversa selecionada** reabre a conversa que você estava vendo.

**Reações rápidas** define os emojis que aparecem nas ações da mensagem. Clique em uma reação para substituí-la. Para movê-la, pressione Control ao clicar. **Restaurar padrões** recupera o conjunto original.

<figure><a href="/docs/macos/preferences.svg"><img src="/docs/macos/preferences.svg" alt="Configurações de Preferências no White Noise para macOS mostrando Inicialização, Reações rápidas, Tradução e Ditado." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Preferências reúne Inicialização, Reações rápidas, Tradução e Ditado. Selecione a imagem para ampliar.</figcaption></figure>

### Tradução

Em **Preferências > Tradução**, escolha um idioma em **Traduzir para**. **Igual ao idioma do app** usa o idioma que você escolheu em **Idioma**.

Para traduzir uma mensagem recebida, escolha **Traduzir** no menu dela. O Apple Translation traduz no próprio Mac e baixa um idioma na primeira vez em que você precisa dele. A seção avisa se o recurso não estiver disponível no seu Mac.

### Ditado

No macOS 26 ou posterior, **Preferências** também tem **Ditado**. Ative **Ditar mensagens**, clique no botão com forma de onda no campo da mensagem e fale. Suas palavras aparecem no campo para você revisar antes de enviar. O macOS baixa da Apple o modelo de fala e transcreve o que você diz no próprio Mac, sem salvar ou enviar o áudio. Se **Modelo de fala** mostrar **Baixar**, clique primeiro nesse botão.

## Relays

Os relays permitem que a conta publique o perfil e receba convites para novas conversas. Abra **Relays** para ver **Relays da conta** e o status de cada um.

- Em **Adicionar relay…**, digite uma **URL do relay** que comece com `wss://` e clique em **Adicionar**. Só é possível usar endereços `ws://` sem criptografia para relays neste Mac.
- Clique em um relay para ver a **URL** e o **Status**. As opções em **Usar para** entram em vigor assim que você as altera. **Perfil** publica o perfil e a lista de relays da conta. **Caixa de entrada** recebe convites para novas conversas e grupos.
- **Remover relay…** remove o relay da conta. Se ele for o único relay de uma função, adicione outro antes de removê-lo.

**Antes de restaurar os padrões:** **Restaurar padrões…** substitui as duas listas de relays da conta pelas listas padrão e remove os relays que você adicionou.

Veja [Relays](/docs/settings/relays) para saber como eles funcionam.

<figure><a href="/docs/macos/relays.svg"><img src="/docs/macos/relays.svg" alt="Configurações de Relays no White Noise para macOS mostrando Relays da conta, status de conexão, Restaurar padrões e Adicionar relay." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Relays mostra Relays da conta, status de conexão, Restaurar padrões e Adicionar relay. Selecione a imagem para ampliar.</figcaption></figure>

## Agentes de IA

Um agente roda em uma máquina ou servidor seu, usa uma conta separada e aparece como qualquer outro contato. Use apenas um agente em que você confia.

Em **Conectores**, clique em **Pré-visualizar prompt** para ler o prompt de configuração. Depois, clique em **Copiar prompt** e cole o texto no seu agente. A única chave incluída no prompt é a pública (npub). Em **Configuração manual**, você pode usar **Copiar chave pública** e abrir a **Documentação do conector de agentes**.

## Suporte e doações

- Em **Suporte**, clique em **Iniciar chat** dentro de **Suporte do White Noise** para pedir ajuda ou enviar uma sugestão. Se você já tiver uma conversa com o suporte, o botão mostra **Abrir chat**. Em **Outras formas de obter ajuda**, há links para o **Site** e para **Enviar e-mail ao suporte**. Veja [Relatar um problema](/docs/troubleshooting/report-problem).
- Em **Doar**, escolha um **Método de doação** para ver o endereço e o código QR ou clique em **Doar com cartão de crédito**.

## Ferramentas de desenvolvedor

Ative **Modo de desenvolvedor** para usar as ferramentas de diagnóstico, entre elas a exportação dos logs de auditoria e as páginas **Pacotes de chaves** e **Grupos em quarentena**. Veja [Diagnóstico e logs locais do macOS](/docs/settings/macos/diagnostics#other-tools).

## Encontrar sua versão e atualizações

No fim da barra lateral das configurações, **White Noise ·** aparece seguido da versão e do número de compilação entre parênteses. Inclua os dois quando relatar um problema.

As compilações DMG diretas verificam se há atualizações automaticamente via Sparkle 2 e incluem **White Noise > Buscar Atualizações…** no menu do app. Compilações feitas a partir do código-fonte não incluem esse item de menu.
