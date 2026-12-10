# 🔀 Git Merge

Si solamente se desean incorporar los cambios nuevos que hayamos ya pasado a través de pruebas oportunas, podemos utilizar el comando:

```bash
git merge
```

---

## ⚡ Fast Forward

Según cómo esté distribuido el repositorio local, en muchos casos aparecerá la frase:

```bash
Fast-forward
```

en la salida del comando.

🚀 Git ha movido el apuntador hacia adelante, ya que la confirmación apuntada en la rama donde has fusionado estaba directamente arriba respecto a la confirmación actual.

💡 Dicho de otro modo: cuando intentas fusionar una confirmación con otra confirmación accesible siguiendo directamente el historial de la primera, Git simplifica las cosas avanzando el puntero, ya que no hay ningún otro trabajo divergente a fusionar.

✅ Esto es lo que se denomina **"avance rápido" (Fast Forward)**.

---

## 📊 Ejemplo visual

### Antes del merge

```text
A --- B --- C (master)
             \
              D --- E (testing)
```

### Después del merge (Fast Forward)

```text
A --- B --- C --- D --- E (master, testing)
```

🔹 No se crea un commit de fusión adicional.

🔹 Git simplemente mueve el apuntador de `master` hasta donde estaba `testing`.

---

## ✅ Resultado

Los cambios realizados ya están en el snapshot del commit apuntado por el branch **master**.