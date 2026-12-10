# 🌳 Branch

Una **branch** o **rama** en Git es simplemente un apuntador móvil que apunta a una de esas confirmaciones.

🌱 La rama por defecto de Git es **master**.

Con la primera confirmación de cambios que se realice, se creará esta rama principal **master** que apuntará a ella.

🔄 En cada confirmación de cambios que hagamos, la rama irá avanzando automáticamente.

📌 La rama **master** apuntará siempre a la última confirmación realizada.

---

# 🤔 ¿Qué sucede cuando creas una nueva rama?

Simplemente se crea un nuevo apuntador para que lo puedas mover libremente.

Por ejemplo, para crear una nueva rama denominada **testing**, usarás el comando:

```bash
git branch testing
```

### 📍 Representación gráfica

```text
A --- B --- C (master)
             \
              D (testing)
```

✅ `master` sigue apuntando a la última confirmación principal.

✅ `testing` permite trabajar de forma independiente sin afectar la rama principal.