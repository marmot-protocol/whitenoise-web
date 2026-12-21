# Seu perfil

Seu perfil é como as pessoas reconhecem você no White Noise. A tela **Perfil** mostra o aviso **O perfil é público**, o que significa que todos na rede podem ver as informações do seu perfil, então adicione apenas dados que você se sinta à vontade para publicar.

## Editar seus dados

1. Vá em **Configurações** > **Perfil** > **Perfil**, ou toque no seu avatar em **Configurações** e depois em **Editar**.
2. Atualize qualquer um destes campos:
   - **Nome**: seu nome de exibição. Toque em **Restaurar o nome salvo** para recuperar o último nome salvo.
   - **Endereço NIP-05**: um endereço Nostr no formato nome@domínio.
   - **Endereço Lightning**: por exemplo, voce@provedordecarteira.com. O White Noise mostra **Verificando…** enquanto confirma o endereço.
   - **Sobre**: uma bio curta.
3. Toque em **Salvar alterações**.

Resultado esperado: **Salvando perfil…** aparece enquanto o White Noise publica suas alterações. Um endereço NIP-05 confirmado mostra **Endereço Nostr verificado**.

## Adicionar uma foto ou um banner

1. Toque em **Adicionar foto** ou **Adicionar banner**. Se você já tem um, toque em **Alterar foto** ou **Alterar banner**.
2. Escolha **Escolher das fotos** ou **Escolher dos arquivos** para usar uma imagem do seu dispositivo ou escolha **Buscar imagem na Web**. Os links de imagem precisam ser URLs HTTPS públicas.
3. Para tirar uma imagem do seu perfil, escolha **Remover foto** ou **Remover banner**.

**Enviando…** permanece na tela até que a imagem seja armazenada.

> **Privacidade:** antes de tocar em **Buscar imagem na Web**, saiba que sua pesquisa vai para um serviço de busca de imagens e que o carregamento dos resultados contata os sites que os hospedam. Esses serviços recebem a requisição e seu endereço IP, como descreve a política de privacidade do White Noise. Escolher uma imagem do seu dispositivo evita essa troca.

As fotos de perfil e os banners são públicos. Remover um deles atualiza seu perfil, mas podem restar cópias nos servidores independentes que o armazenaram ou retransmitiram.

## Verificar o estado do perfil

O White Noise mostra **Configure o seu perfil** até você adicionar um nome. Depois disso, mostra **Perfil pronto** ou **Perfil pronto · Pode adicionar detalhes opcionais**. Toque em **Detalhes** para ver a lista de verificação, em que **Nome de exibição** é marcado como **Recomendado** e os demais itens (**Foto de perfil**, **Biografia**, **Imagem de capa**, **Endereço NIP-05**, **Endereço Lightning**) têm o marcador **Opcional**.

## Compartilhar seu perfil

<figure><a href="/docs/android/share-qr.svg"><img src="/docs/android/share-qr.svg" alt="Tela Compartilhar e conectar com Compartilhar URL do perfil, Compartilhar imagem do perfil e Salvar na galeria acima de um código QR de perfil de exemplo e de Escanear código QR." loading="lazy" width="360" height="780" /></a><figcaption class="type-small">Compartilhar e conectar mostra o código QR do seu perfil. O menu de compartilhamento pode compartilhar um link ou uma imagem do perfil, ou salvar a imagem na sua galeria. Selecione a imagem para ampliar.</figcaption></figure>

Toque no seu perfil no topo de **Configurações** para abrir **Compartilhar e conectar**.

- Deixe alguém escanear seu **Código QR do perfil**.
- Toque na chave pública exibida de forma abreviada para copiá-la, ou toque em **Copiar chave pública**. O White Noise mostra **Copiado**.
- Toque em **Compartilhar e conectar** e depois em **Compartilhar URL do perfil** ou **Compartilhar imagem do perfil**. A imagem diz *Está no White Noise? Me mande uma mensagem aqui.*
- Toque em **Salvar na galeria** para guardar a imagem do cartão. Resultado esperado: **Salvo na galeria**.
- Toque em **Escanear código QR** para escanear o código do perfil de outra pessoa.

Para mostrar seu código sem sair de uma conversa, ative **Virar para mostrar o código QR** em **Configurações** > **Conversas** > **Ações de deslizar**. Com o White Noise aberto, mantenha o celular na vertical e incline a borda superior para longe de você até a tela apontar para a outra pessoa. Segure nessa posição por um instante. Volte para retomar a conversa.

## Trocar de perfil ou adicionar perfis

Em **Configurações**, toque em **Adicionar perfil** se houver um perfil nesse dispositivo ou em **Mudar de perfil** se houver mais de um. **Mudar de perfil** permite escolher outro perfil que já esteja conectado ou adicionar um perfil. Ao adicionar um perfil, toque em **Entrar** para usar uma chave privada, o Amber ou um assinador remoto, ou em **Cadastrar** para criar uma nova identidade. Veja [Instalar e configurar o White Noise](/docs/get-started/install/android) para seguir as etapas.

<figure><a href="/docs/android/add-profile.svg"><img src="/docs/android/add-profile.svg" alt="Opções de Adicionar perfil para entrar ou criar uma nova identidade." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Adicionar outro perfil oferece as mesmas opções Entrar e Cadastrar. Selecione a imagem para ampliar.</figcaption></figure>

Se a criação da identidade ou a entrada com o Amber falhar, comece a etapa de novo. Quando o Amber pedir aprovação, aprove a solicitação para que a entrada possa terminar.

**Sair** fica na parte inferior de **Configurações** e em **Configurações** > **Perfil** > **Chaves do perfil**. Sair mantém seus grupos, histórico e rascunhos de texto neste dispositivo; mensagens de voz não enviadas são excluídas. Para saber sobre as chaves, sobre sair da conta e sobre os dados que **Sair & apagar** remove, veja [Recupere e faça backup das suas chaves](/docs/using/recovery/android) e [Configurações de identidade](/docs/settings/identity).

## Resolver problemas comuns

- Se não for possível salvar o perfil, revise cada campo e toque em **Salvar alterações** de novo. Os endereços NIP-05 e Lightning usam o formato nome@exemplo.com.
- Se um endereço Lightning não for resolvido, corrija a grafia. Quando o White Noise informar um problema de rede, reconecte e salve de novo.
- Se o envio ou o preparo de uma imagem falhar, tente de novo ou escolha outra imagem.
- Se um código escaneado for rejeitado por não ser um perfil do White Noise, peça que a pessoa mostre o código da tela **Compartilhar e conectar** dela.

## Relacionados

- [Configurações de identidade](/docs/settings/identity)
- [Contatos no Android](/docs/using/contacts/android)
- [Seu perfil no iOS](/docs/using/profiles/ios)
