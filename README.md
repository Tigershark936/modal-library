# @adhrnet/modal

Une modal React réutilisable développée par **ADHRNET**.

[![npm version](https://img.shields.io/npm/v/@adhrnet/modal.svg)](https://www.npmjs.com/package/@adhrnet/modal)
[![npm downloads](https://img.shields.io/npm/dt/@adhrnet/modal.svg)](https://www.npmjs.com/package/@adhrnet/modal)

## 🚀 Installation

Installe la librairie depuis npm :
```bash
npm install @adhrnet/modal
```

ou avec Yarn :
```bash
yarn add @adhrnet/modal
```

## 🧩 Utilisation simple

```jsx
import { useState } from "react";
import { Modal } from "@adhrnet/modal";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Ouvrir la modal</button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        👋 Hello depuis la modal ! 👋
      </Modal>
    </>
  );
}
```

---

## ⚙️ Interface du composant 

| Propriété  | Type     | Description                     |
| ---------- | -------- | ------------------------------- |
| `isOpen`   | boolean  | Affiche ou masque la modal      |
| `onClose`  | function | Fonction appelée à la fermeture |
| `children` | node     | Contenu affiché à l’intérieur   |

---

## Développement local

```bash
git clone https://github.com/Tigershark936/modal-library.git
cd modal-library
npm install
```
Puis modifie le code dans src/  
et publie une nouvelle version avec :

```bash
npm version patch
npm publish --access public
```

---
