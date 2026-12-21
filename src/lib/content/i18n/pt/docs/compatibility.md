# Compatibilidade

Esta página lista as versões publicadas e as bases de código-fonte com as quais estes guias foram verificados. Os outros guias apontam para cá para concentrar os detalhes de versão em um só lugar. Para baixar no iPhone, Android e Mac, vá para [Download](/download). Os pacotes do Linux e o app para Mac também têm guias de configuração: [Linux](/docs/get-started/install/linux) e [macOS](/docs/get-started/install/macos).

## Versões de referência por plataforma

### iPhone

Requer iOS 18 ou mais recente. Baixe na App Store; veja [Download](/download).

- Versão da App Store: versão 2026.11.16, lançada em 18 de novembro de 2026. A página da App Store não mostra um número de compilação. A tag mais recente da 2026.11.16 é a compilação 52, `v2026.11.16-build.52`.
- Código-fonte revisado: versão 2026.11.16, compilação 52, commit `c2ee45e980f71f175abba1948022163a9bc11cf1`, verificado em 17 de novembro de 2026. Depois da tag da compilação 52, ele acrescenta uma correção para a rolagem em conversas fixadas e mudanças de testes; nenhuma delas altera os guias.
- Imagens da compilação atual: o campo de mensagem, os emojis personalizados, as figurinhas, os controles de ditado, Aparência, Uso de dados e o diagnóstico foram capturados de uma compilação local Debug-Production inalterada desse código-fonte. Elas mostram um perfil sintético e um grupo fictício de um só membro, não conversas pessoais.
- Imagens anteriores: outras telas selecionadas usam a versão 2026.11.10 (48), código-fonte `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. A imagem mais antiga de **Armazenamento de downloads** está marcada como histórica: essa tela foi removida do código-fonte revisado. Cada captura mantém seu próprio código-fonte e compilação no inventário de imagens.
- Ambiente de captura: iPhone 17, Simulador do iOS 27.2, em 17 de novembro de 2026. Não são binários da App Store nem capturas de um iPhone físico. O ditado por toque e segurar exige iOS 26 ou posterior e um modelo de fala compatível; o próprio app continua compatível com o iOS 18.
- Verificações pendentes: transcrição de fala ao vivo, testes em dispositivo físico e na versão da App Store, entrega de mensagens entre dispositivos, notificações push, recuperação e moderação. As notificações e o compartilhamento de diagnóstico estavam desativados durante a captura. O perfil sintético e o grupo de um só membro continuam no app de produção local; a limpeza não foi verificada. O app de staging que já existia não foi alterado. A cobertura de imagens restante é acompanhada em [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Requer Android 11 ou mais recente. Baixe na Zapstore (recomendado), no Google Play ou no GitHub; veja [Download](/download).

- Versão: `android-v2026.11.17`, compilação 27, código-fonte `045fd9be34aa05de3347a9337622c6a671a8a703`.
- Evidências: revisão do código-fonte da versão. Capturas em inglês feitas em um dispositivo com a compilação de prévia do CI do [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), código-fonte `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37, dados de teste sintéticos, navegadas em um dispositivo. Essa compilação é anterior à versão em quatro mudanças de carregamento de mídia e de imagens, atalhos no cabeçalho do chat, o leitor de PDF e HTML e uma correção na página de Membros. Nenhuma delas altera as telas mostradas.
- Verificações pendentes: testes completos de entrega.

As capturas de tela do Android em outros idiomas foram feitas com a compilação de prévia do CI do [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) e dados de teste sintéticos.

### Linux

Há pacotes disponíveis para x86-64, com um tarball portátil para ARM64. O [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) oferece AppImage, Flatpak e tarballs portáteis. Os tarballs portáteis exigem glibc 2.39 ou mais recente.

- Última versão pública: `v2026.10.6-build.1`.
- Código-fonte revisado: `7d961e3526b534bd7283e5d409677806c5c64f2c`.
- Origem das capturas de tela: compilação publicada `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`.
- Evidências: o tarball portátil para x86-64 teve o checksum verificado, foi iniciado e navegado com o driver de vídeo fictício do SDL, contas sintéticas e a rede desativada. As capturas de tela preservam os pixels renderizados pelo app; as legendas distinguem rascunhos de mensagens enviadas.
- Verificações pendentes: instalação do AppImage e do Flatpak, assinantes remotos, recuperação completa, integração com as notificações da área de trabalho e entrega entre clientes diferentes. As capturas de tela não estabelecem quais controles mais novos do código-fonte estão na versão publicada.

Os controles de novo chat variam entre essas versões de referência. A compilação publicada abre um formulário de endereço e nome do grupo e permite um grupo sem outro membro. O código-fonte revisado usa um seletor de contatos, seguido de **New group** (Novo grupo), e exige um primeiro membro. Os guias descrevem o código-fonte revisado; as capturas de tela ficam ao lado de controles presentes na versão publicada capturada.

### macOS

É preciso ter um Mac com chip da Apple e macOS 15.6 ou mais recente. Obtenha a imagem de disco notarizada com Developer ID (`White-Noise-macOS-arm64.dmg`) em [Download](/download) ou no [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest), ou compile a partir do [repositório do código-fonte](https://github.com/marmot-protocol/whitenoise-mac); veja [Instalar e configurar o White Noise](/docs/get-started/install/macos).

- Versão: `v2026.12.21`, build 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, verificada em 21 de dezembro de 2026. As compilações DMG diretas incluem atualizações automáticas via Sparkle 2 (**White Noise > Buscar Atualizações…**).
- Capturas de tela: dezesseis capturas em inglês de uma compilação local Debug inalterada de `v2026.12.21` (build 34) no macOS 27.2.1, usando perfis sintéticos e um grupo fictício de dois membros com o compartilhamento de diagnóstico desativado. Os dados isolados de desenvolvimento foram removidos após a captura.
- Verificações pendentes: entrega de ponta a ponta entre dispositivos separados, ações de notificações da área de trabalho, vinculação de dispositivos e recuperação.

### Computador do conector de agentes

O guia de configuração atual no site lista Mac e Linux. O suporte ao Windows é desconhecido.

## O que isso significa

- As instruções de iOS e Android usam os códigos-fonte revisados acima. As capturas de tela do iOS abrangem duas compilações locais identificadas separadamente. Se um controle for diferente, compare a versão do seu app com a versão de referência dessa plataforma e atualize o app quando houver uma versão mais nova.
- As instruções de macOS seguem a versão revisada acima. Se um controle for diferente, compare a versão do seu app com a referência do macOS e escolha **White Noise > Buscar Atualizações…** (ou instale o DMG mais recente no GitHub Releases).
- As instruções do Linux usam o código-fonte revisado acima, que pode incluir controles mais novos que a versão pública. O app do Linux usa um cofre criptografado por senha e tem seu próprio procedimento de backup; as instruções de recuperação do celular não se aplicam a esse cofre.
- As capturas de tela de dispositivos usam dados de teste sintéticos e mostram como navegar pelo app. A entrega de mensagens entre dispositivos reais ficou fora do escopo delas. As ilustrações adicionais do app usam as renderizações de referência da interface registradas no projeto Android, no código-fonte revisado. Elas ilustram os controles sem afirmar que esses recursos foram executados em um dispositivo.
- Os guias foram verificados com essas fontes e continuam sem teste de ponta a ponta em cada versão.
- Versões diferentes do app e clientes diferentes continuam sem teste em conjunto como um todo.
- No iPhone, Android e Linux, a vinculação de dispositivos ainda está em desenvolvimento. Uma segunda instalação não sincroniza seu histórico. O código-fonte revisado para Mac permite vincular dispositivos quando **Dispositivos** aparece nas configurações. Veja [Vincular este Mac a outro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device).
- Os conectores de agentes rodam no seu computador Mac ou Linux, separados do app de celular.

Para o código-fonte do MDK fixado, a toolchain do Rust e o resultado do teste focado, veja [Início rápido da compilação](/docs/build/quickstart).

## Encontre sua versão

No iPhone, abra Ajustes, depois Geral, depois Armazenamento do iPhone, e selecione White Noise para ver a versão instalada. No Android, abra **Configurações > Ajuda e suporte > Ajuda > Sobre e licenças**. **Versão** e **Compilação** mostram o que está instalado. Compare com os nomes das versões no GitHub Releases, como `android-v2026.11.17`. Os detalhes do app White Noise nas configurações do sistema do Android também mostram a versão.

No Linux, abra **Settings > About** (Configurações > Sobre) e compare a versão com a tag da versão do Linux no GitHub.

No macOS, abra as configurações. A versão e o build ficam na parte inferior da barra lateral, depois de **White Noise ·**.

## Informar um problema

Ao informar um problema, inclua sua plataforma e a versão do sistema operacional, além da versão e da compilação do app. Antes, remova dos prints os dados de outras pessoas. Depois, siga [Informar um problema](/docs/troubleshooting/report-problem).
