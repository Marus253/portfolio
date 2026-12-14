# Portfolio — Warren Musau

Portfolio personnel simple : présentation, projets et contact.

**Stack :** React 18 · Vite · TypeScript · Tailwind CSS

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère dist/
npm run preview
```

## Modifier le contenu

Les projets sont définis dans `src/data/projects.ts` et les informations de contact dans `src/data/profile.ts`.

## Déploiement (GitHub Pages)

Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque push sur `main`.
Activer une fois : **Settings → Pages → Source : GitHub Actions**.
