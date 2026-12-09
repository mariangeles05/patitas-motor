# Bitácora

## MiniReto 1 – Linked nodes

### Diagram

```
cabeza
  |
  v
[ Vaccination ] --> [ Weight check ] --> [ Dental cleaning ] --> null
```

### Lost link

I set `siguiente` of the first node to `null`.

```
cabeza
  |
  v
[ Vaccination ] --> null

[ Weight check ] --> [ Dental cleaning ] --> null    (nobody points here)
```

**What happens:** the traversal prints only the vaccination and stops.

**Why:** the loop ends when `actual` is `null`, and the first node now points to nothing. The other two nodes still exist in memory, but no reference leads to them from `cabeza`. A linked list is only as complete as its chain of links, like a sheet taken out of the folder.

## MiniReto 2 – Linked list with head and tail

### Before coding: which references change

`agregarAlFinal(X)`

```
Empty list
  before: cabeza -> null              cola -> null
  after:  cabeza -> [X] -> null       cola -> X
  changes: cabeza, cola, tamanio

One node
  before: cabeza -> [A] -> null                  cola -> A
  after:  cabeza -> [A] -> [X] -> null           cola -> X
  changes: A.siguiente, cola, tamanio

Several nodes
  before: cabeza -> [A] -> [B] -> [C] -> null            cola -> C
  after:  cabeza -> [A] -> [B] -> [C] -> [X] -> null     cola -> X
  changes: C.siguiente, cola, tamanio
```

`agregarAlInicio(X)`

```
Empty list
  before: cabeza -> null              cola -> null
  after:  cabeza -> [X] -> null       cola -> X
  changes: cabeza, cola, tamanio

One node
  before: cabeza -> [A] -> null                  cola -> A
  after:  cabeza -> [X] -> [A] -> null           cola -> A
  changes: X.siguiente, cabeza, tamanio

Several nodes
  before: cabeza -> [A] -> [B] -> [C] -> null            cola -> C
  after:  cabeza -> [X] -> [A] -> [B] -> [C] -> null     cola -> C
  changes: X.siguiente, cabeza, tamanio
```

In an empty list both methods make `cabeza` and `cola` point to the same new node. With data, adding at the end never touches `cabeza`, and adding at the start never touches `cola`.

### Complexity

| Method | Time | Why |
|--------|------|-----|
| `agregarAlFinal` | O(1) | `cola` gives the last node directly, so there is no loop. |
| `agregarAlInicio` | O(1) | Only `cabeza` and the new node change. |
| `recorrer` | O(n) | Visits every node once. |
| `aArreglo` | O(n) | Uses `recorrer`; it also creates an array of `n` items. |
| `estaVacia` | O(1) | Reads `tamanio`. |
| `obtenerTamanio` | O(1) | `tamanio` is updated on every insert, so nothing is counted. |

`node pruebas/lista.js` runs the six cases. After each one it checks `aArreglo()`, `cabeza`, `cola`, `tamanio`, and that `tamanio` equals the real number of nodes.