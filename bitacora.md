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

## MiniReto 4 – Clinical registry (v0.1)

`RegistroClinico` keeps a `Map` from pet name to its own `ListaEnlazada`. `registrarAtencion` creates the history the first time a pet appears and adds each visit at the end, so every history stays in chronological order. `node src/reporte.js` prints each history, its number of visits, its total cost and its last vaccination.

The last vaccination is found with `buscar`, not with indexes. Each pet has at most one vaccination in the data, so the first match is also the last one.

### Linked list vs array

| Operation | ListaEnlazada | Array | Why |
|-----------|---------------|-------|-----|
| Add at the end | O(1) | O(1) amortized (`push`) | The list uses `cola`; the array sometimes has to grow its memory. |
| Add at the start | O(1) | O(n) (`unshift`) | The list only moves `cabeza`; the array shifts every element one position. |
| Access visit number k | O(n) | O(1) | The list walks k nodes from `cabeza`; the array jumps straight to the index. |
| Search | O(n) | O(n) | Both check the items one by one. |
| Remove the first | O(1) | O(n) (`shift`) | The list moves `cabeza` to the next node; the array shifts every element. |

The list wins when the history grows at the start or end, as in Patitas. The array wins when you need a specific position.

## MiniReto 5 – Queue (FIFO)

### State of the queue

```
encolar Lola    frente -> [Lola] -> null                     final -> Lola
encolar Toby    frente -> [Lola] -> [Toby] -> null            final -> Toby
encolar Mía     frente -> [Lola] -> [Toby] -> [Mía] -> null   final -> Mía
desencolar      frente -> [Toby] -> [Mía] -> null             final -> Mía   (returns Lola)
```

Enqueuing only touches `final`; dequeuing only touches `frente`. When the last turn leaves, both become `null`.

### Tests

`node pruebas/cola.js` enqueues five turns and they leave in the exact order they arrived. Dequeuing an empty queue returns `null` and leaves `frente` and `final` as `null` and the size at 0.

### Queue vs array with 100,000 turns

Measured with `console.time` (`node pruebas/medirCola.js`):

| Implementation | Enqueue 100,000 | Dequeue 100,000 |
|----------------|-----------------|-----------------|
| `Cola` (nodes) | 27.7 ms | 2.8 ms |
| Array (`push` / `shift`) | 8.2 ms | 733.6 ms |

### Complexity

| Operation | `Cola` | Array |
|-----------|--------|-------|
| Enqueue (`encolar` / `push`) | O(1) | O(1) amortized |
| Dequeue (`desencolar` / `shift`) | O(1) | O(n) |
| See the front (`verFrente` / `[0]`) | O(1) | O(1) |
| Size and empty check | O(1) | O(1) |

**Why the difference.** `shift()` removes position 0 and then moves every remaining element one position to the left, so each call costs O(n) and emptying 100,000 turns costs about n²/2 moves. `desencolar()` only moves `frente` to the next node; nothing else changes, so it stays O(1). `push` was a bit faster than `encolar` because `encolar` creates a new `Nodo` per turn, but that cost is constant and does not grow with the queue.

## MiniReto 6 – Reception with urgent and general queues

### Manual calculation (before coding)

One room, 20 minutes per visit. Urgent visits go first; inside each type, first come, first served. Only pets that have already arrived can be called. When a pet arrives at the same minute the room becomes free, it is registered before calling the next one.

| Room free at | Waiting (urgent / general) | Called | Arrived | Starts | Wait |
|--------------|----------------------------|--------|---------|--------|------|
| 8:00 | – / Toby | Toby | 8:00 | 8:00 | 0 min |
| 8:20 | Luna / Max, Simón | Luna | 8:10 | 8:20 | 10 min |
| 8:40 | Kira / Max, Simón, Nala | Kira | 8:25 | 8:40 | 15 min |
| 9:00 | Rocky / Max, Simón, Nala | Rocky | 9:00 | 9:00 | 0 min |
| 9:20 | – / Max, Simón, Nala | Max | 8:05 | 9:20 | 75 min |
| 9:40 | – / Simón, Nala | Simón | 8:20 | 9:40 | 80 min |
| 10:00 | – / Nala | Nala | 8:40 | 10:00 | 80 min |

- Urgent average: (10 + 15 + 0) / 3 = **8.33 min**
- General average: (0 + 75 + 80 + 80) / 4 = **58.75 min**

### Program vs manual calculation

`node src/simulacion.js` gives the same order, the same start times, the same waits and the same two averages, so there was no error to document. The key decision is Rocky: he arrives at 9:00, exactly when the room becomes free. Because arrivals are registered before calling, he is attended at 9:00. If the program called first, Max would have been attended at 9:00 while an urgent case was waiting.
## MiniReto 7 – Stack (LIFO) and undo/redo

### Nodes or array?

`Pila` is built with nodes: `apilar` puts the new node on top and `desapilar` moves `tope` to the next one. Every operation is O(1) in every case and it reuses `Nodo`. An array with `push` and `pop` would also work (O(1) amortized, because it works at the end and never shifts), but sometimes it has to grow its memory, and nodes keep the same model as the rest of the engine.

| Operation | Time |
|-----------|------|
| `apilar` | O(1) |
| `desapilar` | O(1) |
| `verTope` | O(1) |
| `estaVacia` | O(1) |
| `tamanio` | O(1) |

### Reversible actions

Each action is stored as `{ tipo, mascota, atencion }`. To undo `agregar`, the editor deletes that visit. To undo `eliminar`, it puts the visit back after the visit that came before it (`anterior`), or at the start if it was the first one, so the order is not lost. Any new action empties the redo stack.

### Trace

`node pruebas/editor.js` (stacks read from the top, left side):

| Step | History | Undo stack | Redo stack |
|------|---------|------------|------------|
| 1. agregar A | [A] | [agregar A] | [] |
| 2. agregar B | [A, B] | [agregar B, agregar A] | [] |
| 3. eliminar A | [B] | [eliminar A, agregar B, agregar A] | [] |
| 4. deshacer | [A, B] | [agregar B, agregar A] | [eliminar A] |
| 5. deshacer | [A] | [agregar A] | [agregar B, eliminar A] |
| 6. rehacer | [A, B] | [agregar B, agregar A] | [eliminar A] |
| 7. agregar C | [A, B, C] | [agregar C, agregar B, agregar A] | [] |
| 8. rehacer | [A, B, C] | [agregar C, agregar B, agregar A] | [] |

Step 7 is a new action, so it empties the redo stack, and the last `rehacer` does nothing (returns `null`). Undo and redo with empty stacks also return `null` without errors.

## MiniReto 8 – Integrated simulation (v0.2)

`node src/simulacion.js` runs the whole Saturday morning: pets arrive, the reception calls them with the urgent-first policy, and each finished visit is saved in the pet's history through the `Editor`. The histories from Day 1 are loaded first, so Toby ends with 4 visits.

### Simulated error

When Max is attended, his visit is saved in Simón's history by mistake. The error is detected, `deshacer()` removes it from Simón, and the visit is saved again in Max's history. At the end the program checks that all 7 Saturday visits are in the right histories and that Simón has only his own.

### Safety check

Calling the next pet with an empty waiting room prints a warning and returns `null` instead of failing.

### Structures of the engine

| Structure | Principle | Use in Patitas | Main operations |
|-----------|-----------|----------------|-----------------|
| `ListaEnlazada` | Sequential | Each pet's clinical history | Add at start/end O(1); search, insert after, delete O(n) |
| `Cola` | FIFO | Waiting line at reception | `encolar`, `desencolar`, `verFrente` O(1) |
| `Pila` | LIFO | Undo and redo stacks | `apilar`, `desapilar`, `verTope` O(1) |
| `RegistroClinico` | Map of lists | One history per pet | Find a history O(1); register a visit O(1) |
| `Recepcion` | Two FIFO queues with priority | Urgent before general | `registrarLlegada`, `llamarSiguiente` O(1) |
| `Editor` | Two LIFO stacks | Undo/redo of the receptionist | `agregar` O(1); `eliminar` O(n); undo/redo of `agregar` O(n) (it deletes a visit), of `eliminar` O(n) (it inserts after a visit) |

## MiniReto 9 – Recursive catalog

### Design

| Function | Base case | Reduction | Combination |
|----------|-----------|-----------|-------------|
| `contarServicios` | No subcategories: returns its own services. | Calls itself on each subcategory. | Own services + the count of every subcategory. |
| `listarCatalogo` | No subcategories: prints its name and services and stops. | Calls itself on each subcategory with `nivel + 1`. | Prints itself first, then its children, indented with `"  ".repeat(nivel)`. |
| `profundidad` | No subcategories: returns 1. | Calls itself on each subcategory. | 1 + the deepest subcategory. |

Results: 9 services and 3 levels. After adding "Oftalmología" inside "Especializada": 10 services and 4 levels, with no change to the code.

### Call stack: `contarServicios(Cirugías)`

```
step  call stack (top on the right)          what happens
1     [Cirugías]                             0 own services
2     [Cirugías, Esterilización]             base case, returns 2
3     [Cirugías]                             total = 0 + 2
4     [Cirugías, Limpieza dental]            base case, returns 1
5     [Cirugías]                             total = 2 + 1, returns 3
```

## MiniReto 10 – Routes and packages

- `buscarServicio` and `rutaDeServicio` return as soon as they find the service (`return` inside the loop), so the remaining branches are never visited. The route is built on the way back: each level puts its own name in front.
- Gata: `Patitas › Cirugías › Esterilización › Gata`. Peluquería: `null`.
- `serviciosEnRango(catalogo, 80000, 150000)` returns 5: Consulta a domicilio, Dermatología, Cardiología, Con anestesia and Triple felina.
- `precioPaquete` separates the recursive sum (`sumarServicios`) from the discount, applied once: Cirugías = 780,000 × 0.9 = **702,000**.

### The common error: discount in every recursive call

| Level | Wrong (× 0.9 in each call) |
|-------|----------------------------|
| Esterilización | 630,000 × 0.9 = 567,000 |
| Limpieza dental | 150,000 × 0.9 = 135,000 |
| Cirugías | (567,000 + 135,000) × 0.9 = **631,800** |

The result is 70,200 less than the right price, because services one level down get the discount twice (19 % instead of 10 %), and each extra level adds another discount.
## MiniReto 11 – Recursion on the linked list

- The recursive versions give the same results as the iterative ones for Lola, Toby and Mía (`node pruebas/recursion.js`).
- **`imprimirAlReves`.** Each call first calls itself with the next node and prints only when that call returns. The call stack keeps every pending node, so when the base case (`null`) is reached, the nodes print from the last to the first. The call stack does the job of an explicit stack.
- **100,000 visits.** `tamanioRecursivo()` throws `RangeError: Maximum call stack size exceeded`. Each node adds a frame that stays on the call stack until the end of the list, so the memory is O(n), and Node's call stack only fits about 12,000–13,000 frames (measured on my machine).

| Operation | Iterative (time / memory) | Recursive (time / memory) | Official version |
|-----------|---------------------------|---------------------------|------------------|
| Size | O(1) / O(1), `tamanio` counter | O(n) / O(n) | Iterative: the counter already has it, and recursion overflows with long lists. |
| Total cost | O(n) / O(1) | O(n) / O(n) | Iterative: same time, constant memory, no overflow. |
| Search | O(n) / O(1) | O(n) / O(n) | Iterative: same reason. |
| Print in reverse | O(n) / O(n), needs an array or stack | O(n) / O(n) | Recursive: both need O(n) memory, it is simpler, and a pet's history is far below 12,000 visits. |

## MiniReto 12 – Patitas v1.0

`src/` is split into `estructuras/` and `dominio/`. `node demo.js` shows the five sections and `node pruebas/todo.js` checks a normal and an edge case of each structure.

## Week summary

| MiniReto | Built | Structure and why |
|----------|-------|-------------------|
| 1 | Linked nodes | `Nodo`: the minimum piece of a chain. |
| 2 | List with head and tail | `cola` gives O(1) inserts at the end. |
| 3 | Search, insert, delete | `anterior` and `actual`, so the chain is never cut. |
| 4 | Registry (v0.1) | `Map` of lists: one history per pet. |
| 5 | Waiting line | `Cola` with nodes: O(1) dequeue, unlike `shift()`. |
| 6 | Urgent cases first | Two queues: priority between them, order inside each. |
| 7 | Undo and redo | Two stacks: the last action is the first to revert. |
| 8 | Simulation (v0.2) | Queues, stacks and lists together. |
| 9 | Nested catalog | Recursion: each category has the catalog's shape. |
| 10 | Routes and packages | Early return; discount applied once. |
| 11 | Recursive list | Iterative stays official: recursion overflows the stack. |
| 12 | Demo and docs (v1.0) | Folders, final tests and product README. |