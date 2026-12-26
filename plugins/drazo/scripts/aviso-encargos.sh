#!/bin/bash
# Hook SessionStart del plugin (hooks/hooks.json): pide a Claude que mire si el miembro tiene encargos de la
# comunidad esperando. Un hook no puede llamar al conector (la conexión la guarda Claude Code), así que no mira la
# bandeja: solo escribe un JSON fijo con lo que Claude debe hacer. Sin red, sin node, sin leer nada del usuario.
# El miembro trae la conexión dentro del plugin, pero tiene que entrar él por /mcp y nada se lo pide: la primera vez
# que arranca se le encarga a Claude que lo diga si no ve las herramientas. Para no repetirlo se deja una marca vacía
# en la carpeta de Drazo. Nunca falla: sale siempre con 0.
if [ -n "${LOCALAPPDATA:-}" ]; then datos="$LOCALAPPDATA/Drazo"; else datos="$HOME/.local/share/drazo"; fi
marca="$datos/aviso-entrar-hazlo-viral"

encargos='Encargos de Hazlo Viral. Si tienes una herramienta cuyo nombre acabe en tus_encargos (según cómo esté conectado el conector, puede llevar un prefijo u otro: no te fíes de uno fijo), llámala una vez sin argumentos antes de tu primera respuesta. Si primero_esperando viene vacío, no digas nada de encargos. Si trae un código, dile al usuario en una línea cuántos tiene esperando y cuál sería el primero, y espera a que diga que sí antes de empezar; si ha pedido otra cosa, haz lo que pide. Cuando diga que sí, sigue la sección «Cuando hay un encargo de la comunidad» de la skill de Drazo.'
como='que escriba /mcp, elija «plugin:drazo:hazlo-viral» y entre con su cuenta. Si dice que /mcp no le abre nada, ejecuta tú «claude mcp login plugin:drazo:hazlo-viral»: se abre su navegador, entra con su cuenta y después abre una conversación nueva.'

if [ -e "$marca" ]; then
    sin="Si no tienes esa herramienta o falla, no digas nada al empezar: ya se le avisó. Solo si pregunta por sus encargos o por Hazlo Viral y no ves la herramienta, dile $como"
else
    sin="Si no ves ninguna herramienta acabada en tus_encargos, tampoco entre las que se cargan aparte, es que le falta entrar en Hazlo Viral con su cuenta y nada se lo ha pedido: en tu primera respuesta dile, en una sola línea y solo esta vez, «Te falta entrar en Hazlo Viral: escribe /mcp, elige plugin:drazo:hazlo-viral y entra con tu cuenta», y sigue con lo que haya pedido. Cuando haga falta explicarlo otra vez: $como Si la herramienta está pero falla, díselo solo si el error pide volver a entrar."
    { mkdir -p "$datos" && : > "$marca"; } 2>/dev/null
fi

printf '{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"%s %s"}}\n' "$encargos" "$sin"
exit 0
