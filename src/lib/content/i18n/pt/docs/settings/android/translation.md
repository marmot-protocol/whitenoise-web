# Traduzir mensagens

A tradução é feita pelo **Offline Translator**, um app separado que executa a tradução no seu dispositivo. O White Noise passa o texto das mensagens para esse app, e você gerencia os pacotes de idiomas dentro dele.

> **Privacidade:** o Offline Translator pode gravar mensagens e traduções nos registros do sistema Android. O White Noise não pode garantir a segurança de textos processados por outro app.

## Configurar o Offline Translator

O White Noise só funciona com o Offline Translator 0.8.3 ou mais recente assinado pelo desenvolvedor original. O app recusa qualquer cópia assinada por outra pessoa e não envia texto a ela.

1. Abra **Configurações** > **Voz e idioma** > **Traduzir** e toque em **Instalar Offline Translator**. Na maioria dos celulares, isso abre o Offline Translator na Zapstore ou a página dele na Zapstore pelo navegador. Em outros dispositivos, abre [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7) na página de lançamento do desenvolvedor no GitHub.
2. Abra o Offline Translator e instale os pacotes de idiomas de que você precisa. Instale um pacote para cada idioma do qual e para o qual você quer traduzir.
3. Volte ao White Noise. Toque e segure uma mensagem de texto e depois toque em **Traduzir**.

Na primeira vez que você traduz, o app exibe um aviso de privacidade. Toque em **Aceitar** para continuar. O mecanismo detecta o idioma da mensagem e traduz para o idioma de destino da conversa. Mensagens com mais de 16.384 caracteres não podem ser traduzidas.

Quando a tradução estiver pronta, um botão ao lado da mensagem alterna entre a tradução e o original. Durante a tradução, aparece um indicador circular de progresso com a indicação **A traduzir no dispositivo…**. Veja [Traduzir uma mensagem](/docs/using/messages/android#translate-a-message) para os controles da mensagem.

### Traduzir antes de enviar

Adicione o atalho **Traduzir** ao campo de mensagem ou ative **Traduzir** ali para traduzir o que você escreve. No primeiro uso, aparece o mesmo aviso de privacidade. O campo de mensagem mostra **A tradução aparece aqui** e **Será enviado** e envia o texto traduzido. O envio é bloqueado se a tradução estiver pendente, ausente ou desatualizada. O idioma de destino das mensagens enviadas fica salvo para cada conversa. Se você ditar com **Traduzir** ligado, o app traduz o texto ditado quando o ditado termina. Se o app não detectar o idioma, ele pede que você digite um pouco mais.

### Solução de problemas

- **Instala Offline Translator para traduzir neste dispositivo:** Instale-o seguindo as etapas acima.
- **Este motor não está verificado ou não é compatível. Nenhum texto foi enviado**: instale o Offline Translator do desenvolvedor original seguindo as etapas acima.
- **Esta versão do Offline Translator não é suportada. Atualize-a e tente novamente**: atualize o Offline Translator para a versão 0.8.3 ou mais recente.
- **Não foi possível contactar o Offline Translator. Abra-o uma vez e tente novamente**: abra o Offline Translator, volte e tente novamente.
- **O Offline Translator parou ou demorou demasiado. Tente novamente**: tente novamente. Mensagens longas demoram mais para traduzir.
- **Escolhe um idioma de origem e tenta novamente:** O app não conseguiu detectar o idioma. Escolha-o no motor e tente de novo.
- **Instala o pacote do idioma de origem no motor:** Abra o Offline Translator, instale o pacote desse idioma e tente de novo.
- **Este idioma precisa de uma versão mais recente do Offline Translator**: atualize o Offline Translator e tente novamente.
- **A tradução falhou. Verifica os pacotes de idiomas e tenta novamente:** Abra o Offline Translator e confira se os pacotes de que você precisa estão instalados.
- **Tradução indisponível. Toca em Traduzir para tentar novamente:** Toque em **Traduzir** de novo.
- **Nenhuma app conseguiu abrir o Offline Translator nem a sua página de transferência:** Instale um navegador web e tente de novo.
- **O idioma de destino guardado não está disponível no Offline Translator**: escolha outro **Idioma de destino**.

## Configurações globais

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Configurações de tradução com o aviso do Offline Translator, Traduzir mensagens automaticamente desativado, Idioma de destino e Instalar a partir do GitHub." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Mostrado a partir da versão 2026.11.17 (em que o botão de instalação dizia Instalar a partir do GitHub; a versão 2026.12.18 usa Instalar Offline Translator). Selecione a imagem para ampliar.</figcaption></figure>

Abra **Configurações** > **Voz e idioma** > **Traduzir**. A tela repete o aviso de privacidade acima. Essas configurações valem para o dispositivo. Você pode personalizá-las por perfil em **Configurações** > **Perfil** > **Padrões das conversas** e por conversa em **Configurações da conversa**.

| Controle | Efeito |
|---|---|
| **Traduzir mensagens automaticamente** | Ativa ou desativa a tradução automática nas conversas que não têm configuração própria. Vem desativada. |
| **Idioma de destino** | Idioma para o qual as mensagens serão traduzidas. O padrão é o idioma do dispositivo, quando o Offline Translator tiver suporte a ele. Nos outros casos, o padrão é o inglês. Selecionar um idioma na lista não instala o pacote. Adicione-o no Offline Translator. |
| **Abrir Offline Translator** | Abre o Offline Translator para você instalar e gerenciar pacotes de idiomas. Se ele não estiver instalado, o controle mostra **Instalar Offline Translator**. |

A opção **Traduzir** em uma mensagem continua disponível com qualquer configuração. A tradução automática só funciona nos chats em que a opção está ativada.

## Um chat

Abra os detalhes da conversa e vá até **Configurações da conversa**. Toque em **Traduzir mensagens automaticamente** ou **Idioma de destino** para ajustar a opção nessa conversa. A escolha fica salva separadamente para cada perfil. As alterações valem na hora.

- **Padrão** segue os **Padrões das conversas** do perfil, que por sua vez seguem a configuração do dispositivo. O valor que seria usado aparece ao lado.
- **Ativado**, **Desativado** ou a escolha de um idioma vale apenas para esta conversa.
- Abaixo dessas opções aparece **Abrir Offline Translator** ou **Instalar Offline Translator**, se o app ainda não estiver instalado.

Mudar o modo não muda o idioma de destino. Essas configurações guardam apenas suas escolhas. O texto das mensagens e as traduções ficam fora delas.

[Configurações do Android](/docs/settings/android)
