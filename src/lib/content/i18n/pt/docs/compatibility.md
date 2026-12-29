# Compatibilidade

Esta página lista as versões e o código-fonte usados para verificar os guias. Os outros guias apontam para cá para reunir as informações de versão em um só lugar. Veja [Baixar](/download) para os pacotes de iPhone, Android, Mac, Windows e Linux.

## Versões de referência por plataforma

### iPhone

Requer iOS 18 ou mais recente. Baixe na App Store; veja [Download](/download).

- Versão da App Store: em 20 de dezembro de 2026, a App Store oferecia a versão 2026.11.16, lançada em 18 de novembro de 2026. A página da App Store não mostra um número de compilação.
- Código-fonte revisado: versão 2026.12.18, compilação 61, commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc` no branch `master` do iOS, verificado em 20 de dezembro de 2026. Esta é a compilação em teste para a próxima versão da App Store. Ela acrescenta dispositivos vinculados, o status da criptografia resistente à computação quântica, sessões de agentes nos chats e outros controles que a versão 2026.11.16 não tem. Se o seu app mostra 2026.11.16, algumas etapas descrevem controles que você ainda não tem.
- Imagens da compilação atual: Boas-vindas, Entrar, Bate-papos, Configurações, Dispositivos, Aparência, Privacidade e segurança, Data & Storage, Gerenciar armazenamento, Agentes de IA, Nova enquete, Dados do grupo, Relés do grupo e Moderação do grupo foram capturadas em 21 de dezembro de 2026 a partir de uma compilação local Debug-Production inalterada do código-fonte revisado, versão 2026.12.18 (61), commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc`. Elas mostram um perfil sintético e um grupo fictício de um só membro, não conversas pessoais.
- Imagens anteriores: o campo de mensagem, os emojis personalizados, as figurinhas, os controles de ditado e o diagnóstico usam a versão 2026.11.16 (52), código-fonte `c2ee45e980f71f175abba1948022163a9bc11cf1`. Outras telas selecionadas usam a versão 2026.11.10 (48), código-fonte `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. A imagem mais antiga de **Armazenamento de downloads** está marcada como histórica: essa tela foi removida do código-fonte revisado. Cada captura mantém seu próprio código-fonte e compilação no inventário de imagens.
- Ambiente de captura: iPhone 17, Simulador do iOS 27.2 (17 de novembro e 21 de dezembro de 2026). Não são binários da App Store nem capturas de um iPhone físico. O ditado por toque e segurar e **Transcrever** em mensagens de voz exigem iOS 26 ou posterior e um modelo de fala compatível; o próprio app continua compatível com o iOS 18.
- Verificações pendentes: transcrição de fala ao vivo, testes em dispositivo físico e na versão da App Store, vinculação de dispositivos, upgrades para a criptografia resistente à computação quântica, entrega de mensagens entre dispositivos, notificações push, recuperação e moderação. As notificações e o compartilhamento de diagnóstico estavam desativados durante a captura. O perfil sintético e o grupo de um só membro continuam no app de produção local; a limpeza não foi verificada. O app de staging que já existia não foi alterado. A cobertura de imagens restante é acompanhada em [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Requer Android 11 ou mais recente. Baixe na Zapstore (recomendado), no Google Play ou no GitHub; veja [Download](/download).

- Última versão pública: `android-v2026.11.17`.
- Código-fonte revisado: versão 2026.12.18, compilação 31, commit `a9e483251263dc3d31e32530527958b93eb4e98f`. Os controles documentados a partir do código-fonte revisado podem ser mais recentes do que a última versão pública até a publicação da versão 2026.12.18.
- Evidência: revisão do código-fonte. As capturas em inglês foram feitas ao percorrer o app em um dispositivo com a compilação de prévia da CI do [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), código-fonte `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37 e dados de teste sintéticos. Essa compilação é anterior à versão 2026.11.17. Algumas telas mudaram desde então. Quando uma captura difere do app, o texto do guia segue o código-fonte revisado.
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

### macOS

É preciso ter um Mac com chip da Apple e macOS 15.6 ou mais recente. Obtenha a imagem de disco notarizada com Developer ID (`White-Noise-macOS-arm64.dmg`) em [Download](/download) ou no [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest), ou compile a partir do [repositório do código-fonte](https://github.com/marmot-protocol/whitenoise-mac); veja [Instalar e configurar o White Noise](/docs/get-started/install/macos).

- Versão: `v2026.12.21`, build 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, verificada em 21 de dezembro de 2026. As compilações DMG diretas incluem atualizações automáticas via Sparkle 2 (**White Noise > Buscar Atualizações…**).
- Capturas de tela: dezesseis capturas em inglês de uma compilação local Debug inalterada de `v2026.12.21` (build 34) no macOS 27.2.1, usando perfis sintéticos e um grupo fictício de dois membros com o compartilhamento de diagnóstico desativado. Os dados isolados de desenvolvimento foram removidos após a captura.
- Verificações pendentes: entrega de ponta a ponta entre dispositivos separados, ações de notificações da área de trabalho, vinculação de dispositivos e recuperação.

### Computador do conector de agentes

O guia de configuração atual no site lista Mac e Linux. O suporte ao Windows é desconhecido.

## O que isso significa

- As instruções de iOS e Android usam os códigos-fonte revisados acima. O código-fonte revisado do iOS é mais novo que a versão da App Store. As capturas de tela do iOS abrangem três compilações locais identificadas separadamente, incluindo quatorze capturas da compilação revisada 2026.12.18 (61). Se um controle for diferente, compare a versão do seu app com a versão de referência dessa plataforma e atualize o app quando houver uma versão mais nova.
- As instruções de macOS seguem a versão revisada acima. Se um controle for diferente, compare a versão do seu app com a referência do macOS e escolha **White Noise > Buscar Atualizações…** (ou instale o DMG mais recente no GitHub Releases).
- As instruções para Linux e Windows seguem a versão estável mais recente. O aplicativo para computador usa um cofre criptografado com senha e tem seu próprio procedimento de backup. As instruções de recuperação para o celular não se aplicam a esse cofre.
- As capturas de um dispositivo usam dados de teste sintéticos e mostram como navegar pelo app. A entrega de mensagens entre dispositivos reais ficou fora do escopo desse teste. As demais ilustrações usam imagens de referência da interface registradas no repositório do projeto Android na versão 2026.11.17. Elas mostram os controles sem afirmar que os recursos foram usados em um dispositivo. As ilustrações das telas “Conversas” e “Cadastrar” no Android são renderizações da versão 2026.12.21 que mostram conversas fictícias e um nome gerado aleatoriamente.
- Os guias foram verificados com essas fontes e continuam sem teste de ponta a ponta em cada versão.
- Versões diferentes do app e clientes diferentes continuam sem teste em conjunto como um todo.
- No Android, no código-fonte revisado do iOS e no macOS, você pode vincular dispositivos para usar a mesma conta em todos eles; em conversas compatíveis, os dispositivos podem entrar e compartilhar mensagens anteriores (veja [Dispositivos vinculados](/docs/using/devices/android) no Android, [Dispositivos](/docs/settings/ios#devices) no iOS e [Vincular este Mac a outro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device) no macOS). Os dispositivos vinculados também são um recurso novo no aplicativo para Linux e Windows e não foram testados para estes guias; sem vincular os dispositivos, uma segunda instalação não sincroniza seu histórico.
- Os conectores de agentes rodam no seu computador Mac ou Linux, separados do app de celular.

Para o código-fonte do MDK fixado, a toolchain do Rust e o resultado do teste focado, veja [Início rápido da compilação](/docs/build/quickstart).

## Encontre sua versão

No iPhone, abra Ajustes, depois Geral, depois Armazenamento do iPhone, e selecione White Noise para ver a versão instalada. No Android, abra **Configurações > Ajuda e suporte > Ajuda > Sobre e licenças**. **Versão** e **Compilação** mostram o que está instalado. Compare com os nomes das versões no GitHub Releases, como `android-v2026.11.17`. Os detalhes do app White Noise nas configurações do sistema do Android também mostram a versão.

No Windows e no Linux, abra **Settings > Help & about** e compare o número da versão com a tag da versão do aplicativo no GitHub.

No macOS, abra as configurações. A versão e o build ficam na parte inferior da barra lateral, depois de **White Noise ·**.

## Informar um problema

Ao informar um problema, inclua sua plataforma e a versão do sistema operacional, além da versão e da compilação do app. Antes, remova dos prints os dados de outras pessoas. Depois, siga [Informar um problema](/docs/troubleshooting/report-problem).
