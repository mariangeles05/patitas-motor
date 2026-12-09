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

## MiniReto 3 – Search, insert after and delete

### Before coding: the three deletion cases

```
Delete the head (A)
  before: cabeza -> [A] -> [B] -> [C] -> null
  after:  cabeza -> [B] -> [C] -> null
  change: cabeza = A.siguiente

Delete a middle node (B)
  before: cabeza -> [A] -> [B] -> [C] -> null
  after:  cabeza -> [A] -> [C] -> null
  change: anterior.siguiente = actual.siguiente  (A now points to C)

Delete the tail (C)
  before: cabeza -> [A] -> [B] -> [C] -> null     cola -> C
  after:  cabeza -> [A] -> [B] -> null            cola -> B
  change: B.siguiente = null, cola = anterior
```

If the deleted node is the only one, `cabeza` and `cola` both become `null`.

### Edge cases

All run with `node pruebas/casosBorde.js`, checking `cabeza`, `cola`, `tamanio` and the real node count after each one.

| Case | Returns | List after |
|------|---------|------------|
| Delete in an empty list | `null` | `[]`, nothing changes |
| Delete the only node | the data | `[]`, `cabeza` and `cola` are `null` |
| Delete the head | the data | `[B, C]`, `cabeza` is B |
| Delete the tail | the data | `[A, B]`, `cola` is B and `B.siguiente` is `null` |
| Delete something that does not exist | `null` | unchanged |
| Insert after the tail | `true` | `[A, B, C, D]`, `cola` is D |

### Complexity

| Method | Time | Why |
|--------|------|-----|
| `buscar` | O(n) | In the worst case it checks every node. |
| `insertarDespuesDe` | O(n) | Finding the node is O(n); linking the new one is O(1). |
| `eliminar` | O(n) | Finding the node and its previous one is O(n); relinking is O(1). |

### Why deleting the tail needs a traversal

After deleting the tail, the new tail is the node before it. `cola` points to the last node, but nodes only point forward, so the last node does not know which node comes before it. The only way to find it is to walk from `cabeza` keeping `anterior`, which is O(n). A doubly linked list, where every node also has `anterior`, would make it O(1).