# patitas-motor

Clinical history engine for the Patitas veterinary clinic, built with plain JavaScript and Node.js. This first step models each visit as a node that points to the next one, like the sheets of a folder.

## How to run it

You need [Node.js](https://nodejs.org) installed. Open a terminal and run:

```bash
git clone https://github.com/mariangeles05/patitas-motor.git
cd patitas-motor
node pruebas/nodos.js
```


That prints the history of each pet with its number of visits, total cost and last vaccination.

Tests:

```bash
node src/reporte.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/casosBorde.js
node pruebas/cola.js
node pruebas/medirCola.js
node pruebas/editor.js
```

## Structures

- `Nodo` (`src/Nodo.js`): holds one visit (`dato`) and a reference to the next node (`siguiente`).
- `ListaEnlazada` (`src/ListaEnlazada.js`): keeps `cabeza`, `cola` and `tamanio`. It adds at the start and at the end in O(1), and can traverse, search, insert after a node and delete.
- `RegistroClinico` (`src/RegistroClinico.js`): a `Map` with one `ListaEnlazada` per pet.
`Recepcion`: two queues, urgent and general; urgent visits go first.
- `Pila`: LIFO stack with O(1) operations.
- `Editor`: wraps `RegistroClinico` with `agregar`, `eliminar`, `deshacer` and `rehacer`.

## Versions

| Tag | Day | What it contains |
|-----|-----|------------------|
| `v0.1` | 1 | Linked list, edge cases, clinical registry and list vs array table. |
| `v0.2` | 2 | Queues, stacks, undo/redo and the Saturday simulation. |

The log of decisions, diagrams and complexities is in `bitacora.md`.

## Files

- `src/datos.js`: the visits digitized so far.
- `src/reporte.js`: the report for the clinic.
- `pruebas/`: manual nodes, insertion tests and edge case tests.
- `bitacora.md`: diagrams, edge cases, complexities and the list vs array comparison.