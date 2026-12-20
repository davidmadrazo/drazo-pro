#!/bin/bash
# Hook SessionStart del plugin (hooks/hooks.json): pide a Claude que mire si el miembro tiene encargos de la
# comunidad esperando. Un hook no puede llamar al conector (la conexión la guarda Claude Code), así que no mira la
# bandeja: solo escribe un JSON fijo con lo que Claude debe hacer. Sin red, sin node, sin leer nada del usuario.
# Nunca falla: sale siempre con 0.
cat <<'JSON'
{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"Encargos de Hazlo Viral. Si tienes una herramienta cuyo nombre acabe en tus_encargos (según cómo esté conectado el conector, puede llevar un prefijo u otro: no te fíes de uno fijo), llámala una vez sin argumentos antes de tu primera respuesta. Si primero_esperando viene vacío, no digas nada de encargos. Si trae un código, dile al usuario en una línea cuántos tiene esperando y cuál sería el primero, y espera a que diga que sí antes de empezar; si ha pedido otra cosa, haz lo que pide. Cuando diga que sí, sigue la sección «Cuando hay un encargo de la comunidad» de la skill de Drazo. Si no tienes esa herramienta o falla, no digas nada."}}
JSON
exit 0
