# Compatibilidade entre clientes

Dois clientes Marmot podem funcionar juntos quando tratam identidades, convites e alterações de grupo da mesma forma. A especificação define essas regras e as bibliotecas as implementam. Cada versão de biblioteca ou de app pode cobrir uma parte diferente da especificação.

## Antes de afirmar que há compatibilidade

1. Anote os commits ou as versões exatas da especificação, da biblioteca e do app em teste.
2. Verifique a identidade. As contas usam chaves públicas Nostr, e cada cliente precisa verificar se a conta autorizou a chave de participação MLS de cada dispositivo.
3. Verifique os convites. Em cada cliente, publique o material de chave, envie um convite e aceite um.
4. Verifique as alterações de grupo. Adicione e remova membros e processe atualizações que chegam fora de ordem.
5. Verifique a entrega por mais de um relay. O transporte do Marmot não pode depender de um único servidor.
6. Envie uma mensagem de teste inofensiva de cada lado. Avalie cada etapa pelo que o destinatário vê, não pelo status de envio local.

## Resultado esperado

Você termina com um registro por escrito de quais fluxos funcionaram entre quais versões. Afirme compatibilidade apenas para esses fluxos e essas versões.

## Limites conhecidos

- O suporte a dispositivos vinculados ainda está em desenvolvimento. Importar a mesma identidade em outro dispositivo não sincroniza o histórico nem o estado de criptografia.

## Escalonamento

Se dois clientes discordarem sobre o estado do grupo, guarde as versões e os erros dos dois clientes. Depois, relate o problema no repositório da especificação ou da biblioteca, com os passos para reproduzi-lo.
