# ⚠️ Resolución de conflictos

En algunas ocasiones, los procesos de fusión no suelen ser fluidos.

Si hay modificaciones dispares en una misma porción de un mismo archivo en las dos ramas distintas que pretendes fusionar, **Git no será capaz de fusionarlas directamente**.

🛑 Por ejemplo, si en tu trabajo del problema **#53** has modificado una misma porción que también ha sido modificada en el problema **hotfix**, verás un conflicto como el que se muestra debajo.

💡 **Git no hace los cambios automáticamente**, sino que espera a que tú elijas qué cambios conservar.

Para ver qué archivos permanecen sin fusionar en un determinado momento conflictivo de una fusión, puedes usar el comando:

```bash
git status
```

---

## 🔀 Ejemplo de conflicto

```bash
git merge iss53
```

Salida:

```bash
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

---

# 👥 Git: Desarrollo colaborativo

Todo aquello que sea conflictivo y no se haya podido resolver se marca como **unmerged** (sin fusionar).

🚨 Git añade a los archivos conflictivos unos marcadores especiales de resolución de conflictos que te guiarán cuando abras manualmente los archivos implicados y los edites para corregirlos.

El archivo conflictivo contendrá algo como:

```html
<<<<<<< HEAD:index.html
<div id="footer">contact : email.support@github.com</div>
=======
<div id="footer">
  please contact us at support@github.com
</div>
>>>>>>> iss53:index.html
```

---

## 🔍 ¿Qué significa cada marcador?

```text
<<<<<<< HEAD
```
✅ Tu versión actual (rama donde estás parado).

```text
=======
```
⚖️ Separador entre ambas versiones.

```text
>>>>>>> iss53
```
✅ Versión proveniente de la rama que estás fusionando.

---

## 🛠️ Cómo resolverlo

1. Abrir el archivo conflictivo.
2. Revisar ambas versiones.
3. Elegir cuál mantener o combinar ambas.
4. Eliminar los marcadores:
   - `<<<<<<<`
   - `=======`
   - `>>>>>>>`
5. Guardar el archivo.

Ejemplo resuelto:

```html
<div id="footer">
  Contact: support@github.com
</div>
```

6. Agregar los cambios:

```bash
git add index.html
```

7. Finalizar la fusión:

```bash
git commit
```

---

## ✅ Resultado

Una vez resuelto el conflicto y realizado el commit, Git completará la fusión y las ramas quedarán integradas correctamente.