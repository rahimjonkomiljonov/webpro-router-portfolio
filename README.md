# Portfolio as a React SPA (React Router v6)

Web Programming K0126_002, React Router homework and the 4-page portfolio code challenge.

Live: https://rahimjonkomiljonov.github.io/webpro-router-portfolio/

- Pages: Home, About, Projects, Contact, sharing one `Layout` with a `NavLink` navigation bar and a footer
- `/projects/:id` detail pages (`useParams`), with a Back button (`useNavigate`)
- Filter projects by technology (`useState` + `.filter`)
- A 404 page for unknown routes (`path="*"`)
- All content in `src/data.js`, not hard-coded in the JSX
- Contact page: a React-controlled form with validation that logs the message to the console
- `HashRouter`, because GitHub Pages cannot redirect every path to `index.html`

## Run

```
npm install
npm run dev
```
