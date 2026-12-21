# Compatibilidade

Esta página lista as versões e o código-fonte usados para verificar os guias. Os outros guias apontam para cá para reunir as informações de versão em um só lugar. Veja [Baixar](/download) para os pacotes de iPhone, Android, Windows e Linux.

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

<a id="linux"></a>

### Linux e Windows

O aplicativo para computador funciona no Windows 10 ou mais recente e no Linux. As [versões no GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases) incluem um instalador e um ZIP portátil para Windows x86-64, um AppImage e um Flatpak para x86-64 e tarballs portáteis para x86-64 e ARM64. Os tarballs portáteis exigem glibc 2.39 ou mais recente. Veja [Instalar e configurar o White Noise](/docs/get-started/install/linux).

- Versão estável mais recente: `v2026.11.27-build.2`, publicada em 27 de novembro de 2026. (Uma pré-versão mais recente, `v2026.11.28-build.1`, também está publicada no GitHub Releases e fornece algumas capturas localizadas.)
- Código-fonte revisado: o commit da versão, `084ac37092f613167f255546fb26e331540aeb98`.
- Origem das capturas: a versão anterior `v2026.10.6-build.1`, compilação `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`. Foi verificado o hash do tarball portátil para x86-64. A navegação no aplicativo foi testada com o driver de vídeo simulado do SDL, contas fictícias e conexão de rede desligada. As legendas indicam onde a versão atual tem outra aparência.
- Verificações no Windows: a lista de arquivos da versão, o arquivo `SHA256SUMS.txt`, o cabeçalho do instalador, que não tem assinatura de código, e a lista de arquivos do ZIP portátil. O local de instalação, a pasta de dados, as atualizações e o funcionamento da desinstalação foram conferidos no código do aplicativo e no atualizador Velopack 1.2.158.
- Verificações pendentes: execução dos dois pacotes para Windows, instalação do AppImage e do Flatpak, assinadores remotos, dispositivos vinculados, recuperação completa, integração com as notificações do sistema e entrega de mensagens entre clientes diferentes.

### Computador do conector de agentes

O guia de configuração atual no site lista Mac e Linux. O suporte ao Windows é desconhecido.

## O que isso significa

- As instruções de iOS e Android usam os códigos-fonte revisados acima. As capturas de tela do iOS abrangem duas compilações locais identificadas separadamente. Se um controle for diferente, compare a versão do seu app com a versão de referência dessa plataforma e atualize o app quando houver uma versão mais nova.
- As instruções para Linux e Windows seguem a versão estável mais recente. O aplicativo para computador usa um cofre criptografado com senha e tem seu próprio procedimento de backup. As instruções de recuperação para o celular não se aplicam a esse cofre.
- As capturas de tela de dispositivos usam dados de teste sintéticos e mostram como navegar pelo app. A entrega de mensagens entre dispositivos reais ficou fora do escopo delas. As ilustrações adicionais do app usam as renderizações de referência da interface registradas no projeto Android, no código-fonte revisado. Elas ilustram os controles sem afirmar que esses recursos foram executados em um dispositivo.
- Os guias foram verificados com essas fontes e continuam sem teste de ponta a ponta em cada versão.
- Versões diferentes do app e clientes diferentes continuam sem teste em conjunto como um todo.
- Os dispositivos vinculados são um recurso novo no aplicativo para Linux e Windows que não foi testado para estes guias. Sem vincular os dispositivos, uma segunda instalação não sincroniza seu histórico.
- Os conectores de agentes rodam no seu computador Mac ou Linux, separados do app de celular.

Para o código-fonte do MDK fixado, a toolchain do Rust e o resultado do teste focado, veja [Início rápido da compilação](/docs/build/quickstart).

## Encontre sua versão

No iPhone, abra Ajustes, depois Geral, depois Armazenamento do iPhone, e selecione White Noise para ver a versão instalada. No Android, abra **Configurações > Ajuda e suporte > Ajuda > Sobre e licenças**. **Versão** e **Compilação** mostram o que está instalado. Compare com os nomes das versões no GitHub Releases, como `android-v2026.11.17`. Os detalhes do app White Noise nas configurações do sistema do Android também mostram a versão.

No Windows e no Linux, abra **Settings > Help & about** e compare o número da versão com a tag da versão do aplicativo no GitHub.

## Informar um problema

Ao informar um problema, inclua sua plataforma e a versão do sistema operacional, além da versão e da compilação do app. Antes, remova dos prints os dados de outras pessoas. Depois, siga [Informar um problema](/docs/troubleshooting/report-problem).
