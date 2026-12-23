# T3 Capi Theme

Tema oscuro y ámbar para T3 Code con dos capibaras en pixel art. Siesta descansa en la barra lateral y Ovillo duerme encima del campo de escritura.

![Demo del tema con Siesta en la barra lateral y Ovillo sobre el campo de escritura](rcr-t3-capi-vista.png)

Las dos respiran y sueñan en un ciclo de 6 segundos, sin transiciones ni cambios de figura. Con la preferencia del sistema para reducir el movimiento se quedan quietas.

## Probar sin instalar

[Descarga el repositorio en ZIP](https://github.com/RaulCDev/T3-Capi-Theme-RCR/archive/refs/heads/main.zip), descomprímelo y abre [rcr-t3-capi-demo.html](rcr-t3-capi-demo.html) en un navegador moderno. La demo usa el PNG y el CSS del tema sobre una interfaz simplificada.

## Instalación en T3 Code

### Importar un solo archivo

En **Settings → Appearance → Add theme**, elige [rcr-t3-capi-importar.json](rcr-t3-capi-importar.json) o pega su contenido. Ya lleva los dibujos dentro.

### Copiar los archivos al servidor

1. Copia [rcr-t3-capi.json](rcr-t3-capi.json) y [rcr-t3-capi.png](rcr-t3-capi.png) juntos en el directorio de temas del servidor de T3 Code. Conserva los dos nombres.
2. En **Settings → Appearance**, selecciona **RCR T3 Capi Theme** en modo oscuro. Si utilizas la CLI de T3 Code también puedes ejecutar `t3 theme set rcr-t3-capi`.
3. Para volver al tema anterior, selecciónalo de nuevo en **Appearance**.

En Windows, la carpeta habitual es `%USERPROFILE%\.t3\userdata\themes`. En macOS y Linux es `~/.t3/userdata/themes/`. Si personalizaste el directorio de estado, usa su subcarpeta `themes`.

Importar únicamente `rcr-t3-capi.json` deja fuera los dibujos. Consulta la [guía de apariencia de T3 Code](https://github.com/pingdotgg/t3code/blob/main/docs/user/appearance.md) para comprobar la compatibilidad con tu versión. La aplicación móvil utiliza su propio sistema de temas.

## Colores

| Uso | Color |
| --- | --- |
| Acento, conversación activa, línea de la cabecera y mensajes enviados | `#F5D842` |
| Fondo de la conversación | `#1B1B1E` |
| Barra lateral | `#101011` |
| Campo de escritura | `#28292D` |
| Tarjetas | `#27272A` |

## Compatibilidad

La paleta se ha reconstruido a partir de capturas. En T3 Code hay dos diferencias pendientes de corregir: la barra superior no coincide con el diseño original y algunos textos de la aplicación salen en un tono ámbar que se lee peor. Las tarjetas y la posición de Ovillo dependen de atributos internos de la aplicación (`data-testid="sidebar-row-card"` y `data-chat-composer-main-surface`), que pueden cambiar entre versiones.

## Archivos de desarrollo

- [rcr-t3-capi.css](rcr-t3-capi.css) contiene las reglas del tema. Edita este archivo para cambiar el diseño.
- [rcr-t3-capi.mjs](rcr-t3-capi.mjs) contiene los dibujos, los fotogramas y la paleta. Con Node.js 22 o superior, `node rcr-t3-capi.mjs` regenera el JSON y el PNG. No instala ni activa el tema.
- [rcr-t3-capi-importar.mjs](rcr-t3-capi-importar.mjs) genera el JSON con los dibujos incluidos. Ejecútalo después del anterior.

La hoja PNG conserva las seis capibaras del proyecto. El tema usa dos y las otras cuatro quedan disponibles para futuras variantes.
