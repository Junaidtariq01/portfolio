### Junaid's Portfolio

Hello. I'm Junaid, a software engineer with a passion for creating innovative solutions. I'm excited to share my work and showcase my skills.

I have a strong background in software development,IoT and embeddings and Training AI models, with experience in various programming languages and technologies. I'm particularly skilled in Python, C, C++, JavaScript, and Java, and I'm always eager to learn new languages and frameworks.

# Contact me:

`https://www.junaidtariq.in`
`https://www.linkedin.com/in/JunaidTariq01`
`https://www.github.com/JunaidTariq01`

https://youtube.com/@theupcomingai

# Portfolio admin

The public project list is read from MongoDB when `MONGODB_URI` is configured. On its first connection, the app copies the current projects from `src/static/portfolio.ts` into the `projects` collection. The existing editable website sections are also inserted into the `siteContent` collection, with one document per section (`hero`, `about`, `services`, `education`, `skills`, `contact`, `footer`, `privacy`, `terms`, and `theme`). Admin edits update those MongoDB documents. If MongoDB is not configured, the portfolio continues to show its built-in content.

1. Create a MongoDB Atlas cluster and database user, then allow your deployment host and local development IP in the cluster network access list.
2. Add `MONGODB_URI` and `MONGODB_DB` to `.env.local` locally and to your hosting provider's server environment variables.
3. Set `ADMIN_PASSWORD` to a long, unique password and `ADMIN_SESSION_SECRET` to a random value of at least 32 characters. Keep these values server-side; do not prefix them with `NEXT_PUBLIC_`.
4. Restart the development server and open `/admin`. Sign in to add, edit, or delete project cards. Use **Website content** to edit the hero, about, services, education, skills, contact details, footer, privacy policy, terms, and default theme with form fields and add/remove controls.

MongoDB credentials and admin secrets must also be configured in the production hosting environment. The admin session is held in an HTTP-only, same-site cookie and expires after eight hours.
