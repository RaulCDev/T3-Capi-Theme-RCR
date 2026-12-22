# T3 Capi Theme

Tema oscuro para T3 Code con capibaras en pixel art en la barra lateral y en la esquina inferior derecha de una conversación vacía.

![Brote, Paseo y Pancita en píxel liso](rcr-t3-capi-vista.png)

Las dos esquinas cambian juntas cada cinco minutos. La transición de hojas dura 1,6 segundos. Con la preferencia del sistema para reducir el movimiento se muestra una imagen fija.

| Escena | Barra lateral | Conversación |
| --- | --- | --- |
| Brote | Siesta respira mientras duerme | Brote parpadea, sonríe y balancea las hojas |
| Paseo | Curiosa olfatea una hoja | Paseo camina y mueve las orejas |
| Pancita | Ovillo sueña acurrucada | Pancita juega con las patas |

## Probar sin instalar

[Descarga el repositorio en ZIP](https://github.com/RaulCDev/T3-Capi-Theme-RCR/archive/refs/heads/main.zip), descomprímelo y abre [rcr-t3-capi-demo.html](rcr-t3-capi-demo.html) en un navegador moderno. La demo usa el PNG y el CSS del tema. Permite pausar, adelantar la transición y recorrer las tres escenas en 22,8 segundos.

## Instalación en T3 Code

1. Copia [rcr-t3-capi.json](rcr-t3-capi.json) y [rcr-t3-capi.png](rcr-t3-capi.png) juntos en el directorio de temas del servidor de T3 Code. Conserva los dos nombres.
2. En **Settings → Appearance**, selecciona **RCR T3 Capi Theme** en modo oscuro. Si utilizas la CLI de T3 Code también puedes ejecutar `t3 theme set rcr-t3-capi`.
3. Para volver al tema anterior, selecciónalo de nuevo en **Appearance**.

En Windows, la carpeta habitual es `%USERPROFILE%\.t3\userdata\themes`. En macOS y Linux es `~/.t3/userdata/themes/`. Si personalizaste el directorio de estado, usa su subcarpeta `themes`.

El JSON y la imagen se cargan como un tema de entorno. Importar únicamente el JSON deja fuera los dibujos. Consulta la [guía de apariencia de T3 Code](https://github.com/pingdotgg/t3code/blob/main/docs/user/appearance.md) para comprobar la compatibilidad con tu versión. La aplicación móvil utiliza su propio sistema de temas.

## Diseño

El fondo es gris carbón, con acentos lima y una trama de puntos en la barra lateral. La figura derecha se oculta en ventanas pequeñas y cuando hay mensajes para mantener el texto legible. Las figuras dejan pasar el ratón.

La paleta se ha reconstruido a partir de una referencia visual. Las animaciones usan una única hoja PNG transparente, dos posiciones de fondo sincronizadas y CSS. No requieren JavaScript dentro de T3 Code ni recursos externos.

## Archivos de desarrollo

- [rcr-t3-capi.css](rcr-t3-capi.css) contiene las reglas incluidas en el JSON.
- [rcr-t3-capi.mjs](rcr-t3-capi.mjs) contiene los dibujos, los fotogramas y el generador. Con Node.js 22 o superior, `node rcr-t3-capi.mjs` regenera el JSON, el CSS y los dos PNG en la carpeta del proyecto. No instala ni activa el tema.

La hoja tiene 76 columnas por escena. Las primeras 60 contienen los movimientos en reposo y las 16 restantes forman la transición de hojas. El reloj CSS compartido evita que las dos esquinas se desfasen al abrir otra conversación.
