FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Compila Tailwind (requiere tailwindcss en devDependencies)
RUN npm run build:css

# Reduce tamaño: remueve devDependencies luego del build
RUN npm prune --omit=dev

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "app.js"]
