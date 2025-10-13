<p align="right">
  <b>Langues :</b>
  <a href="./README.md">🇬🇧 English</a> |
  <a href="./README.fr.md">🇫🇷 Français</a>
</p>

# @adhrnet/modal

Une modal React réutilisable développée par **ADHRNET**.

[![npm version](https://img.shields.io/npm/v/@adhrnet/modal.svg)](https://www.npmjs.com/package/@adhrnet/modal)
[![npm downloads](https://img.shields.io/npm/dt/@adhrnet/modal.svg)](https://www.npmjs.com/package/@adhrnet/modal)

---

## 📑 Table des matières

1. [🚀 Installation](#-installation)  
2. [🧩 Utilisation simple](#-utilisation-simple)
3. [🖌️ Importer Styles](#-importer-styles)
4. [⚙️ Interface du composant](#️-interface-du-composant)  
5. [⌨️ Gestion clavier](#-gestion-clavier)  
6. [🎨 Classes CSS par défaut](#-classes-css-par-défaut)  
7. [💭 Exemple de style minimal](#-exemple-de-style-minimal)  
8. [🌐 Développement local](#-développement-local)
9. [🔒 Licence](#-licence)  
10. [👤 Auteur](#-auteur)

---

## 🚀 Installation

Installe la librairie depuis npm :
```bash
npm install @adhrnet/modal
```

ou avec Yarn :
```bash
yarn add @adhrnet/modal
```

---

## 🧩 Utilisation simple

```jsx
import { useState } from "react";
import { Modal } from "@adhrnet/modal";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Ouvrir la modal</button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Modal générique"
        message="👋 Hello depuis la modal ! 👋"
        okLabel="Fermer"
        onOk={() => setIsOpen(false)}
      />
    </>
  );
}
```

---

## 🖌️ Importer Styles

Pour appliquer le thème Navy par défaut, importez le CSS fourni avec le package :

```js
import "@adhrnet/modal/dist/modal.css";
```

Si vous préférez un design personnalisé, remplacez simplement les classes CSS.

---

## ⚙️ Interface du composant 

| Prop                   | Type     | Description                                    | Défaut      |
| ---------------------- | -------- | ---------------------------------------------- | ----------- |
| `isOpen`               | boolean  | Affiche ou masque la modal                     | `false`     |
| `onClose`              | function | Fonction appelée à la fermeture                | -           |
| `onOk`                 | function | Fonction appelée à la validation (bouton OK)   | -           |
| `title`                | string   | Titre affiché en haut de la modal              | `"Modal"`   |
| `message`              | string   | Message simple sous le titre                   | `""`        |
| `children`             | node     | Contenu personnalisé dans le corps de la modal | `undefined` |
| `showCloseButton`      | boolean  | Affiche ou masque le bouton ✕                  | `true`      |
| `okLabel`              | string   | Texte du bouton principal                      | `"OK"`      |
| `closeOnBackdropClick` | boolean  | Ferme la modal au clic sur le fond noir        | `true`      |
| `className`            | string   | Classe CSS supplémentaire appliquée à `.modal` | `""`        |
| `style`                | object   | Styles inline sur `.modal`                     | `{}`        |
| `closeButtonStyle`     | object   | Styles inline sur le bouton ✕                  | `{}`        |
| `actionsClassName`     | string   | Classe CSS pour `.modal-actions`               | `""`        |
| `actionsStyle`         | object   | Styles inline sur `.modal-actions`             | `{}`        |

---

## ⌨️ Gestion clavier

| Touche     | Action                              |
| ---------- | ----------------------------------- |
| **Échap**  | Ferme la modal (`onClose`)          |
| **Entrée** | Valide la modal (`onOk`, si défini) |

---

## 🎨 Classes CSS par défaut

| Élément             | Classe            |
| ------------------- | ----------------- |
| Fond noir           | `.modal-backdrop` |
| Conteneur principal | `.modal`          |
| En-tête             | `.modal-header`   |
| Titre               | `.modal-title`    |
| Bouton fermer       | `.modal-close`    |
| Corps / contenu     | `.modal-body`     |
| Actions (bouton OK) | `.modal-actions`  |

---

## 💭 Exemple de style minimal

```css
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.6);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  z-index: 1000;
  animation: fadeIn 0.2s ease-out;
}

.modal {
  width: 550px;
  max-width: 100%;
  background: #fff;
  border: 1px solid #dcdcdc;
  border-radius: 16px;
  box-shadow: 0 18px 40px rgba(0,0,0,.20);
  overflow: hidden;
  animation: modalIn .18s ease-out;
}

.modal-header {
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #c0c0c0;
  background-color: #f8f8f8;
}

.modal-title {
  font-size: 18px;
  color: #001f3f; /* Navy */
  font-weight: 600;
  margin: 0;
}

.modal-close {
  background: transparent;
  border: none;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  color: #DC143C; /* Crimson */
  padding: 4px 8px;
  border-radius: 8px;
  transition: background 0.2s ease;
}
.modal-close:hover { background: #f2f2f2; }

.modal-body {
  padding: 18px;
  color: #333;
  font-size: 14px;
  line-height: 1.5;
}

.modal-actions {
  padding: 0 18px 18px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn-primary {
  background-color: #001f3f; /* Navy */
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.btn-primary:hover {
  background-color: #003366; /* Lighter navy on hover */
}

/* --- ANIMATIONS --- */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes modalIn {
  from {
    transform: translateY(-10px);
    opacity: 0.8;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
```

---

## 🌐 Développement local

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

## 🔒 Licence
Ce projet est distribué sous la licence **MIT** — consultez le fichier [LICENSE](./LICENSE) pour plus de détails.

---

## 👤 Auteur

Développé par  
**Alain**  
Mon GitHub: [ ⚡Retrouvez-moi sur GitHub ⚡](https://github.com/Tigershark936)

