# Compatibilidade

Esta página lista as versões publicadas e as bases de código-fonte com as quais estes guias foram verificados. Os outros guias apontam para cá para concentrar os detalhes de versão em um só lugar. Para os apps de celular, vá para [Download](/download). Para os pacotes do Linux, veja [Instalar e configurar o White Noise](/docs/get-started/install/linux).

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

### Linux

Há pacotes disponíveis para x86-64, com um tarball portátil para ARM64. O [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) oferece AppImage, Flatpak e tarballs portáteis. Os tarballs portáteis exigem glibc 2.39 ou mais recente.

- Última versão pública: `v2026.10.6-build.1`.
- Código-fonte revisado: `7d961e3526b534bd7283e5d409677806c5c64f2c`.
- Origem das capturas de tela: compilação publicada `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`.
- Evidências: o tarball portátil para x86-64 teve o checksum verificado, foi iniciado e navegado com o driver de vídeo fictício do SDL, contas sintéticas e a rede desativada. As capturas de tela preservam os pixels renderizados pelo app; as legendas distinguem rascunhos de mensagens enviadas.
- Verificações pendentes: instalação do AppImage e do Flatpak, assinantes remotos, recuperação completa, integração com as notificações da área de trabalho e entrega entre clientes diferentes. As capturas de tela não estabelecem quais controles mais novos do código-fonte estão na versão publicada.

Os controles de novo chat variam entre essas versões de referência. A compilação publicada abre um formulário de endereço e nome do grupo e permite um grupo sem outro membro. O código-fonte revisado usa um seletor de contatos, seguido de **New group** (Novo grupo), e exige um primeiro membro. Os guias descrevem o código-fonte revisado; as capturas de tela ficam ao lado de controles presentes na versão publicada capturada.

### Computador do conector de agentes

O guia de configuração atual no site lista Mac e Linux. O suporte ao Windows é desconhecido.

## O que isso significa

- As instruções de iOS e Android usam os códigos-fonte revisados acima. O código-fonte revisado do iOS é mais novo que a versão da App Store. As capturas de tela do iOS abrangem três compilações locais identificadas separadamente, incluindo quatorze capturas da compilação revisada 2026.12.18 (61). Se um controle for diferente, compare a versão do seu app com a versão de referência dessa plataforma e atualize o app quando houver uma versão mais nova.
- As instruções do Linux usam o código-fonte revisado acima, que pode incluir controles mais novos que a versão pública. O app do Linux usa um cofre criptografado por senha e tem seu próprio procedimento de backup; as instruções de recuperação do celular não se aplicam a esse cofre.
- As capturas de um dispositivo usam dados de teste sintéticos e mostram como navegar pelo app. A entrega de mensagens entre dispositivos reais ficou fora do escopo desse teste. As demais ilustrações usam imagens de referência da interface registradas no repositório do projeto Android na versão 2026.11.17. Elas mostram os controles sem afirmar que os recursos foram usados em um dispositivo.
- Os guias foram verificados com essas fontes e continuam sem teste de ponta a ponta em cada versão.
- Versões diferentes do app e clientes diferentes continuam sem teste em conjunto como um todo.
- No Android e no código-fonte revisado do iOS, você pode vincular dispositivos para usar a mesma conta em todos eles; em conversas compatíveis, os dispositivos podem entrar e compartilhar mensagens anteriores (veja [Dispositivos vinculados](/docs/using/devices/android) no Android e [Dispositivos](/docs/settings/ios#devices) no iOS). A sincronização entre vários dispositivos em outras plataformas depende da versão de referência de cada plataforma.
- Os conectores de agentes rodam no seu computador Mac ou Linux, separados do app de celular.

Para o código-fonte do MDK fixado, a toolchain do Rust e o resultado do teste focado, veja [Início rápido da compilação](/docs/build/quickstart).

## Encontre sua versão

No iPhone, abra Ajustes, depois Geral, depois Armazenamento do iPhone, e selecione White Noise para ver a versão instalada. No Android, abra **Configurações > Ajuda e suporte > Ajuda > Sobre e licenças**. **Versão** e **Compilação** mostram o que está instalado. Compare com os nomes das versões no GitHub Releases, como `android-v2026.11.17`. Os detalhes do app White Noise nas configurações do sistema do Android também mostram a versão.

No Linux, abra **Settings > About** (Configurações > Sobre) e compare a versão com a tag da versão do Linux no GitHub.

## Informar um problema

Ao informar um problema, inclua sua plataforma e a versão do sistema operacional, além da versão e da compilação do app. Antes, remova dos prints os dados de outras pessoas. Depois, siga [Informar um problema](/docs/troubleshooting/report-problem).
