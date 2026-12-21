# Faça backup e recupere sua conta

Use sua chave privada (nsec) para recuperar o acesso ao perfil. Faça um backup da chave antes de sair da conta, excluir o perfil, apagar os dados do app ou mudar de Mac.

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos).

## O que o backup da chave recupera

O backup da chave privada recupera sua identidade: o perfil e o acesso à conta. Suas conversas ficam fora desse backup. O histórico de mensagens e o estado de criptografia dos grupos (MLS) ficam nos dispositivos. Ao entrar em um Mac novo só com a chave, você começa sem suas conversas anteriores. Para trazê-las, [vincule o Mac a outro dispositivo](#link-this-mac-to-another-device) que ainda tenha as conversas. Se não puder fazer isso, peça aos membros dos seus grupos um novo convite.

## Fazer backup da chave privada

Abra as configurações e selecione **Chaves do perfil**. Em **Faça uma cópia da sua chave privada**, clique em **Fazer backup da chave privada…**.

**Com senha (recomendado)**

1. Clique em **Exportar com palavra-passe…**.
2. Preencha **Senha** e **Confirmar a senha**. Use uma senha longa e exclusiva. Você vai precisar dela para abrir o backup, e o White Noise não a guarda.
3. Clique em **Exportar**, escolha onde salvar o arquivo e clique novamente em **Exportar**.

Ao concluir, o app salva no local escolhido um arquivo de texto com a chave criptografada, que começa com `ncryptsec1`. Guarde a senha separada do arquivo. A tela de login atual exige o nsec já descriptografado. Veja também [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import).

**Sem senha**

> **Aviso:** **Exportar sem palavra-passe…** salva sua chave privada como texto simples. Qualquer pessoa com o arquivo pode usar seu perfil. Use o backup com senha, a menos que você precise do nsec sem criptografia.

Clique em **Exportar sem palavra-passe…** e escolha onde salvar o arquivo.

Na linha **Chave privada** também aparecem **Mostrar a chave privada** e **Copiar chave privada**. Para copiar, você precisa confirmar primeiro. Use esses controles só quando precisar da chave.

Se você entrou com um assinador remoto, **Chave privada** mostra **Não armazenada neste Mac**. Faça o backup da chave no app do assinador.

## Entrar com sua chave

1. Na tela de boas-vindas, clique em **Entrar**.
2. Cole a chave em **Chave privada**. Ela começa com nsec.
3. Clique em **Entrar** e siga as etapas da lista de configuração.

Se o White Noise não conseguir recuperar o andamento da configuração salva para um perfil, ele oferece **Recuperar configuração de início de sessão**. Esse controle desconecta o perfil e substitui a configuração que o app não conseguiu ler. O que já foi publicado nos relays permanece. Depois, você precisa da chave privada ou do assinador remoto para entrar novamente.

## Vincular este Mac a outro dispositivo

Ao vincular um dispositivo, você o adiciona ao perfil. Ao aprovar a solicitação, pode dar ao dispositivo acesso às conversas existentes e ao histórico delas. Os dois dispositivos precisam ter o White Noise com a vinculação de dispositivos ativada (**Dispositivos** aparece nas configurações apenas quando a vinculação de dispositivos está disponível na sua versão) e precisam estar online. Abra as configurações e selecione **Dispositivos**. Escolha **Adicionar dispositivo…** para aprovar um pedido de outro dispositivo, ou **Vincular este Mac…** se este Mac for o dispositivo novo.

**Quando este Mac é o dispositivo novo**

1. Entre neste Mac com a chave privada do perfil.
2. Abra as configurações, selecione **Dispositivos** e clique em **Vincular este Mac…**.
3. Abra o White Noise em um dispositivo que já esteja conectado ao perfil. O pedido aparece lá e expira após 10 minutos.
4. Em **Compare os emojis**, confira se o outro dispositivo mostra os mesmos emojis, na mesma ordem. Só clique em **Correspondem** se todos coincidirem.
5. Escolha **Vincular dispositivo** no outro dispositivo para concluir. Deixe o White Noise aberto neste Mac até aparecer **Este Mac está vinculado**.

**Quando o outro dispositivo é o novo**

1. No dispositivo novo, entre com a chave privada deste perfil.
2. Abra as configurações desse dispositivo, vá até **Dispositivos** e solicite a vinculação.
3. Neste Mac, clique em **Adicionar dispositivo…**. O pedido aparece aqui.
4. Compare os emojis nas duas telas. Clique em **Correspondem** só se forem iguais e estiverem na mesma ordem. Se houver alguma diferença, clique em **Não correspondem**.
5. Dê um nome ao dispositivo e escolha suas opções. Com **Adicionar a todas as minhas conversas**, seus dispositivos adicionam o novo às conversas de que você participa. Com **Trazer o histórico das conversas**, eles enviam o histórico ao adicionar o novo dispositivo a uma conversa.
6. Clique em **Vincular dispositivo**.

Você pode vincular até 20 dispositivos. Em **Seus dispositivos**, **Remover dispositivo…** remove um dispositivo das suas conversas para que ele pare de receber as mensagens delas. Para remover este Mac, saia do perfil.

**Confira os logins:** Em **Logins**, o White Noise lista os logins no seu perfil que nenhum dos seus dispositivos reconhece. Se encontrar um que você não fez, clique em **Não fui eu…**. Outra pessoa pode ter a chave privada. Remova os dispositivos que você não reconhece e considere mudar para uma conta nova.

<figure><a href="/docs/macos/devices.svg"><img src="/docs/macos/devices.svg" alt="Configurações de Dispositivos no White Noise para macOS mostrando Adicionar dispositivo, Vincular este Mac e Logins não reconhecidos." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Configurações de Dispositivos com Adicionar dispositivo, Vincular este Mac e a lista de Logins não reconhecidos. Selecione a imagem para ampliar.</figcaption></figure>

## Importação de backup criptografado

O White Noise exporta backups de identidade protegidos por senha como strings NIP-49 `ncryptsec1`. As telas de login atuais exigem uma chave privada descriptografada (`nsec`). Antes de excluir um perfil ou apagar os dados do app, mantenha uma instalação existente conectada e confirme um método local confiável para descriptografar seu backup `ncryptsec1`. Veja [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import).

## Sair ou apagar

Veja [Seu perfil](/docs/using/profiles/macos#sign-out) para sair, apagar um perfil deste Mac ou excluir o perfil. Para remover todos os perfis e dados do White Noise, veja [Apagar os dados do app](/docs/using/privacy/macos#erase-app-data).

## Veja também

- [Configurações de identidade](/docs/settings/identity)
- [Configurações de privacidade e segurança](/docs/using/privacy/macos)
