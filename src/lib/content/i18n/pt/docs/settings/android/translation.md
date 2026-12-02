# Traduzir mensagens

A tradução é feita pelo **Offline Translator**, um app separado que executa a tradução no seu dispositivo. O White Noise passa o texto das mensagens para esse app, e você gerencia os pacotes de idiomas dentro dele.

> **Privacidade:** O Offline Translator pode gravar o texto das mensagens e as traduções nos logs do sistema Android. O White Noise não pode garantir a segurança do texto tratado por outro app.

## Configurar o Offline Translator

A versão revisada atual do White Noise para Android só funciona com o Offline Translator assinado pelo desenvolvedor original, nas versões 0.8.3, 0.8.4 e 0.8.5. O White Noise não aceita automaticamente versões mais novas. Cada versão nova precisa ter a compatibilidade verificada antes que o White Noise a suporte.

1. Instale o [Offline Translator 0.8.5](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.5) a partir da versão publicada no GitHub pelo desenvolvedor. Se ele não estiver instalado, **Configurações > Voz e idioma > Traduzir** mostra **Instalar a partir do Zapstore** quando a Zapstore oferece uma versão compatível e, caso contrário, **Instalar a partir do GitHub**. No momento a Zapstore lista uma versão mais antiga, então o app abre o GitHub.
2. Abra o Offline Translator e instale os pacotes de idiomas de que você precisa. Instale um pacote para cada idioma do qual e para o qual você quer traduzir.
3. Volte ao White Noise. Toque e segure uma mensagem de texto e depois toque em **Traduzir**.

Na primeira vez que você traduz, o app mostra um aviso de privacidade. Toque em **Aceitar** para continuar. O motor detecta o idioma da mensagem e traduz para o idioma de destino do chat. Se o chat não tiver um idioma de destino utilizável, ele usa o idioma do seu dispositivo. Mensagens com mais de 16.384 caracteres não podem ser traduzidas.

Quando a tradução estiver pronta, um botão ao lado da mensagem alterna entre a tradução e o original. Durante a tradução, aparece um indicador circular de progresso com a indicação **A traduzir no dispositivo…**. Veja [Traduzir uma mensagem](/docs/using/messages/android#translate-a-message) para os controles da mensagem.

### Traduzir antes de enviar

Adicione o atalho **Traduzir** ao campo de mensagem, ou ative **Traduzir** nele, para traduzir seu próprio texto. No primeiro uso, aparece o mesmo aviso de privacidade. O campo de mensagem mostra **A tradução aparece aqui** e **Será enviado**, e envia o texto traduzido, não o original. O envio fica bloqueado enquanto a tradução estiver ausente, pendente ou desatualizada. O idioma de destino do texto enviado é salvo para cada chat. A tradução fica desativada enquanto você dita. Se o app não conseguir detectar o idioma, ele pede que você digite um pouco mais.

### Solução de problemas

- **Instala Offline Translator para traduzir neste dispositivo:** Instale-o pelo link acima.
- **Este motor não está verificado ou não é compatível. Nenhum texto foi enviado:** Instale uma versão compatível pelo link acima.
- **Escolhe um idioma de origem e tenta novamente:** O app não conseguiu detectar o idioma. Escolha-o no motor e tente de novo.
- **Instala o pacote do idioma de origem no motor:** Abra o Offline Translator, instale o pacote desse idioma e tente de novo.
- **Este idioma precisa de uma versão mais recente do Offline Translator:** Atualize o Offline Translator para uma versão compatível e tente de novo.
- **A tradução falhou. Verifica os pacotes de idiomas e tenta novamente:** Abra o Offline Translator e confira se os pacotes de que você precisa estão instalados.
- **Tradução indisponível. Toca em Traduzir para tentar novamente:** Toque em **Traduzir** de novo.
- **Nenhuma app conseguiu abrir o Offline Translator nem a sua página de transferência:** Instale um navegador web e tente de novo.
- **O idioma de destino guardado não está disponível no Offline Translator:** Escolha outro **Idioma de destino**.

## Configurações globais

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Configurações de tradução com o aviso do Offline Translator, Traduzir mensagens automaticamente desativado, Idioma de destino e Instalar a partir do GitHub." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">A tradução indica o motor recomendado e explica onde o texto é processado antes de você ativar a tradução automática. Selecione a imagem para ampliar.</figcaption></figure>

Abra **Configurações > Voz e idioma > Traduzir**. A tela recomenda o Offline Translator, que traduz no seu dispositivo, e repete o aviso de privacidade acima.

| Controle | Efeito |
|---|---|
| Traduzir mensagens automaticamente | Ativa ou desativa a tradução automática em todos os chats que usam a configuração global. Começa desativada. |
| Idioma de destino | O idioma para o qual as mensagens são traduzidas. O idioma inicial é o inglês. Depois de escolher um idioma na lista, instale o pacote correspondente no Offline Translator. |
| Abrir motor | Abre o Offline Translator, onde você instala e gerencia os pacotes de idiomas. Se ele não estiver instalado, este controle mostra **Instalar a partir do Zapstore** ou **Instalar a partir do GitHub**. |

A opção **Traduzir** em uma mensagem continua disponível com qualquer configuração. A tradução automática só funciona nos chats em que a opção está ativada.

## Um chat

Abra os detalhes de um chat e toque em **Traduzir mensagens automaticamente** para definir isso para esse chat. A escolha é salva separadamente para cada perfil. As alterações valem assim que você as faz, e **Fechar** dispensa a caixa de diálogo.

- **Usar definição global** segue **Configurações > Voz e idioma > Traduzir**. **Ativado** ou **Desativado** a substitui somente neste chat.
- **Usar idioma de destino global** começa marcado. Desmarque para escolher outro **Idioma de destino** neste chat.
- **Abrir motor** abre o Offline Translator, ou mostra uma ação de instalação se ele não estiver instalado.

Mudar o modo não muda o idioma de destino. Essas configurações guardam apenas suas escolhas. O texto das mensagens e as traduções ficam fora delas.

[Configurações do Android](/docs/settings/android)
