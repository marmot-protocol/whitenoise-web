# Compatibilidad entre clientes

Dos clientes de Marmot pueden funcionar juntos cuando gestionan las identidades, las invitaciones y los cambios de grupo de la misma manera. La especificación define esas reglas y las bibliotecas las implementan. Cada versión de una biblioteca o app puede cubrir una parte distinta de la especificación.

## Antes de afirmar que hay compatibilidad

1. Anota las versiones o commits exactos de la especificación, la biblioteca y la app que estás probando.
2. Comprueba la identidad. Las cuentas usan claves públicas de Nostr, y cada cliente debe verificar que la cuenta autorizó la clave de membresía MLS de cada dispositivo.
3. Comprueba las invitaciones. Desde cada cliente, publica material de claves, envía una invitación y acepta una.
4. Comprueba los cambios de grupo. Añade y quita miembros, y procesa actualizaciones que lleguen desordenadas.
5. Comprueba la entrega a través de más de un relé. El transporte de Marmot no debe depender de un solo servidor.
6. Envía un mensaje de prueba inofensivo desde cada lado. Juzga cada paso por lo que ve el destinatario, no por el estado de envío local.

## Resultado esperado

Obtienes un registro escrito de qué flujos funcionaron entre qué versiones. Afirma que hay compatibilidad solo para esos flujos y versiones.

## Límites conocidos

- La compatibilidad con dispositivos vinculados aún está en desarrollo. Importar la misma identidad en otro dispositivo no sincroniza el historial ni el estado de cifrado.

## Escalado

Si dos clientes no coinciden sobre el estado de un grupo, guarda las versiones y los errores de ambos. Después, informa del problema en el repositorio de la especificación o de la biblioteca, con los pasos para reproducirlo.
