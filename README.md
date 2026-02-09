GLOBAL TALENT TP2 
Application mobile développée avec Expo / React Native, centrée sur la présentation de services technologiques & RH, avec gestion de thème, consommation d’API, validation de données et responsive design.


Architecture du projet 
app/
 ├─ index.js              
 ├─ services/
 │   └─ index.js          
 ├─ form.js               
 └─ _layout.js            

features/
 ├─ services/
 │   ├─ services.api.js
 │   ├─ services.logic.js
 │   ├─ services.schema.js
 │   ├─ services.data.js  # Fallback local
 │   └─ services.ui.js
 └─ form/
     └─ form.schema.js

components/
 ├─ Screen.js
 ├─ AppButton.js
 ├─ AppInput.js
 ├─ AppText.js
 └─ Title.js

context/
 └─ ThemeContext.js

constants/
 └─ colors.js



🧩 1. Responsive Design

📱 Mobile : contenu centré, lisible, boutons accessibles

💻 Web : largeur limitée (maxWidth) pour éviter un étirement excessif

📐 Adaptation selon la largeur via :

maxWidth

flex

padding conditionnel

👉 Le composant Screen centralise la gestion de l’espace et du fond.



🌐 2. API distante

Utilisation d’une API différente de celles vues en cours

📡 Deux appels fonctionnels :

fetchServices() → liste des services

fetchServiceById(id) → détail d’un service

États UI gérés

⏳ Loading

❌ Error (validation ou réseau)

✅ Data valide affichée

Fallback UI

Si l’API retourne des données invalides :

console.warn("API invalide, fallback local");
return localServices;


🛡️ 3. Validation avec Zod (obligatoire)
Schémas Zod

ServiceSchema

ServicesListSchema

ContactFormSchema

Utilisation de safeParse()

Validation sans crash

Gestion propre des erreurs

Messages clairs pour l’utilisateur

Exemple :

const result = ContactFormSchema.safeParse(data);

if (!result.success) {
  alert(result.error.errors[0].message);
}


🌗 Thème Light / Dark

Gestion globale via ThemeContext

Bouton de changement de thème dans le header (en haut à droite)

Palette harmonisée :

Technologie

Humain

Ressources humaines

Les couleurs sont centralisées dans :

constants/colors.js



🚀 Lancement du projet

npm install

npx expo start