# patitas-motor

Clinical history engine for the Patitas veterinary clinic, built with plain JavaScript and Node.js. This first step models each visit as a node that points to the next one, like the sheets of a folder.

## How to run it

You need [Node.js](https://nodejs.org) installed. Open a terminal and run:

```bash
git clone https://github.com/mariangeles05/patitas-motor.git
cd patitas-motor
node pruebas/nodos.js
```

Expected output: Lola's 3 visits in chronological order and a total cost of $275.000.

## What's inside

- `src/Nodo.js`: the `Nodo` class, with `dato` (the visit) and `siguiente` (the next node, `null` at the end).
- `pruebas/nodos.js`: links 3 visits of Lola (cat, 4 years old) by hand, keeps the first one as `cabeza`, prints them with a `while` loop and adds up the total cost in a second traversal.
- `bitacora.md`: the node diagram and what happens when a link is lost.