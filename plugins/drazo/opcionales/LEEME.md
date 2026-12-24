# Skills opcionales

Aquí viven las skills opcionales: las que usan un servicio de pago de otra empresa, que paga el miembro con su propia cuenta. Están **fuera de `skills/`** a propósito, para que Claude Code no las cargue al instalar el plugin.

Cada una es una carpeta `opcionales/<id>/` con su `SKILL.md` y, en `scripts/paquete/skills.json`, su ficha completa: `tipo_de_opcional` (`video`, `imagen` o `foto`), `servicio`, `coste` (con su unidad, o `por medir`) y `coste_revisado_el`. Sin ficha, o con el coste `por medir`, no se activa. El revisor (`node scripts/revisor/revisar.mjs`) lo comprueba.

Su `SKILL.md` dice el coste antes de cada uso y espera el sí del miembro. Ninguna usa una clave de ProfimaxIA ni de David: la cuenta del servicio es del miembro. Si se conecta entrando con ella (ElevenLabs, Higgsfield), no hay llave; si pide una, se guarda en su ordenador y nunca se escribe en el chat, en un fichero del repo ni en la comunidad.

Activar y quitar: `node scripts/opcional.mjs activar <id>` y `node scripts/opcional.mjs quitar <id>`. Copia la carpeta a `~/.claude/skills/<id>` (en Windows, `%USERPROFILE%\.claude\skills\<id>`) con un `.drazo-opcional` que lleva la versión del paquete; quitar solo borra lo que lleva esa marca. Cuando el paquete se actualiza, el aviso de arranque (`aviso-node.sh`) pone al día las activadas con `node scripts/opcional.mjs al-dia`.

Hoy hay dos: `voz-clonada` («Tu voz clonada»), que saca un audio de su guion con su voz en su cuenta de ElevenLabs, y `foto-pro` («Tu foto profesional»), que hace fotos de estudio suyas a partir de unas del móvil con su cuenta de Higgsfield. La skill del clon (PR 10) viaja de momento en `skills/clon/`, tal como la trae su PR: usa la cuenta de HeyGen del miembro y espera su sí antes de cada gasto, pero no tiene todavía ficha de coste. Pasarla aquí como opcional queda para un encargo posterior.
