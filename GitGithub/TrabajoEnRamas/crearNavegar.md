# 🌿 Crear ramas

En cada confirmación de cambios (**commit**), Git almacena un punto de control que conserva:

✅ Un apuntador a la copia puntual de los contenidos preparados (**staged**).

👤 Metadatos con el autor y el mensaje explicativo.

🔗 Uno o varios apuntadores a las confirmaciones (**commit**) que sean padres directos de esta:
- 📌 Un padre en los casos de confirmación normal.
- 🔀 Múltiples padres en los casos de estar confirmando una fusión (**merge**) de dos o más ramas.

---

# 🌳 Navegar entre ramas

## 🔄 `git checkout`

Para saltar de una rama a otra, tienes que utilizar el comando:

```bash
git checkout
```

🧪 Para hacer una prueba se saltará a la rama **testing** recién creada:

```bash
git checkout testing
```