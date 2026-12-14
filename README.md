# patitas-motor

Clinical history engine for the Patitas veterinary clinic, built with plain JavaScript and Node.js. This first step models each visit as a node that points to the next one, like the sheets of a folder.

## How to run it

You need [Node.js](https://nodejs.org) installed. Open a terminal and run:

```bash
git clone https://github.com/mariangeles05/patitas-motor.git
cd patitas-motor
node demo.js
node pruebas/todo.js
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
| | | `eliminar`, `deshacer`, `rehacer` | O(n) |
| Catalog | Categories inside categories (recursion) | count, list, depth, search, route, package | O(s + c) |

`n` = visits in a history; `s` and `c` = services and categories in the catalog.


## Folders

- `src/estructuras/`: Nodo, ListaEnlazada, Cola, Pila.
- `src/dominio/`: RegistroClinico, Recepcion, Editor, catalogo.
- `pruebas/`: tests of each MiniReto and `todo.js`.
- `bitacora.md`: diagrams, traces, decisions and the week summary.

Versions: `v0.1` (linked list), `v0.2` (queues and stacks), `v1.0` (recursion and demo).