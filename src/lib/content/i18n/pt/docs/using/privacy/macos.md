# Configurações de privacidade e segurança

A maioria desses controles fica nas configurações, em **Privacidade e segurança**.

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos).

## Seu perfil é público

Qualquer pessoa pode ver seu nome, foto e descrição, inclusive quem usa outros apps na mesma rede. Você pode usar um apelido como nome. As fotos podem continuar na internet mesmo depois que você as remove do perfil.

## Diagnóstico

Em **Diagnóstico e melhorias**, há duas opções: **Compartilhar uso e telemetria** e **Compartilhar registros de diagnóstico de grupos**. Elas se aplicam a todas as contas neste Mac. Quando você abre a lista de conversas pela primeira vez, o painel **Ajude a melhorar o White Noise** pergunta se você quer ativá-las. Ambas vêm desativadas. Se você fechar o painel sem ativar nenhuma, as duas ficam marcadas como desativadas. Veja [Diagnóstico e logs locais do macOS](/docs/settings/macos/diagnostics).

## Conteúdo remoto

Alguns conteúdos são carregados de servidores externos às conversas. Ao carregá-los, esses servidores podem ver seu endereço IP. Em **Conteúdo remoto**:

- **Carregar GIFs remotos automaticamente**: quando ativado, abrir uma conversa pode revelar ao GIPHY seu endereço IP e qual GIF foi solicitado. Quando desativado, os GIFs recebidos só carregam quando você clica neles.
- **Carregar figurinhas automaticamente**: quando ativado, abrir uma conversa pode revelar ao servidor de um pacote de figurinhas seu endereço IP e qual figurinha foi solicitada. Quando desativado, as figurinhas de pacotes que você não instalou só carregam quando você clica nelas.
- **Mostrar pré-visualizações de links**: mostra o título e a imagem dos links nas conversas e as publicações Nostr para as quais eles apontam. Ao carregar uma prévia, o site do link, os sites que hospedam as imagens e os relays e serviços de busca usados para obter as publicações podem ver seu endereço IP. As prévias obtidas ficam armazenadas em cache criptografado neste Mac e são removidas junto com os caches de mídia compartilhada quando você sai, desvincula ou remove uma conta.

Se você pesquisar no GIPHY para enviar um GIF ou na internet para escolher uma foto de perfil, os termos da pesquisa também são enviados a esses serviços.

<figure><a href="/docs/macos/privacy-security.svg"><img src="/docs/macos/privacy-security.svg" alt="Configurações de Privacidade e segurança no White Noise para macOS mostrando as opções de Conteúdo remoto e Diagnóstico e melhorias." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Privacidade e segurança controla Conteúdo remoto, Diagnóstico e melhorias e logs armazenados. Selecione a imagem para ampliar.</figcaption></figure>

## Usuários bloqueados

Bloquear uma pessoa oculta as mensagens dela e impede que você envie mensagens a ela em conversas diretas. O histórico existente é mantido.

1. Abra **Usuários bloqueados** em **Privacidade e segurança**.
2. Clique em **Desbloquear** ao lado da pessoa.

As mensagens da pessoa voltam a aparecer e você pode enviar mensagens a ela. Para bloquear alguém, veja [Contatos](/docs/using/contacts/macos#block-someone).

## Apagar os dados do app

> **Aviso:** **Apagar os dados do app…** desconecta todas as contas e remove deste Mac todos os dados do White Noise, inclusive conversas e mensagens. A exclusão é permanente e o app volta ao estado de uma instalação nova. Faça antes um backup da chave privada de cada perfil e confirme se você tem uma cópia funcional ou um método local confiável de descriptografia antes de apagar; veja [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import).

1. Em **Privacidade e segurança**, encontre **Dados do dispositivo** e clique em **Apagar os dados do app…**.
2. Em **Apagar os dados do app?**, clique em **Apagar os dados do app**.

Para remover só um perfil, veja [Seu perfil](/docs/using/profiles/macos#delete-a-profile).

## Veja também

- [Faça backup e recupere sua conta](/docs/using/recovery/macos)
- [Notificações](/docs/using/notifications/macos)
- [Configurações do macOS](/docs/settings/macos)
