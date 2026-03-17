# Generikus Todo Lista Kezelő (TypeScript)

## Projekt leírás

Ez a projekt egy generikus Todo Lista Kezelő alkalmazás TypeScript nyelven.
Az alkalmazás képes különböző típusú teendők kezelésére, például egyszerű szöveges feladatokra vagy dátummal ellátott feladatokra.

A rendszer lehetővé teszi:

* teendők hozzáadását
* teendők törlését
* teendők listázását
* különböző típusú teendők kezelését generikusok segítségével

---

## Használt TypeScript funkciók

A projekt a következő TypeScript elemeket használja:

* **Generikusok** – a `TodoItem<T>` osztály különböző típusú tartalmak kezelésére
* **Map** – a teendők hatékony tárolására
* **Modulok** – a kód logikai egységekre bontására
* **Union típusok** – többféle teendő típus kezelésére
* **Type Guard** – a teendők típusának biztonságos ellenőrzésére
* **Dekorátor** – a teendő hozzáadásának logolására

---

## Projekt struktúra

src/

* models/ – adatmodellek (TodoItem)
* services/ – a teendők kezeléséért felelős osztályok
* decorators/ – dekorátorok
* utils/ – segédfüggvények és type guardok
* index.ts – az alkalmazás belépési pontja

---

## Példa teendő típusokra

A rendszer képes kezelni:

**Egyszerű teendő**

```
"TypeScript tanulás"
```

**Dátummal ellátott teendő**

```
{
  message: "Projekt leadás",
  dueDate: new Date()
}
```

---

## Futtatás

1. Telepítsd a TypeScript-et
2. Fordítsd le a projektet

```
tsc
```

3. Futtasd a lefordított JavaScript fájlt

```
node dist/index.js
```

---

## Összegzés

Ez a projekt bemutatja a TypeScript fontosabb funkcióit, például a generikusokat, a modulokat, a Map használatát, valamint a union típusokat és a type guardokat.
