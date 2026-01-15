# Etapa 1: build React app
FROM node:18 AS build
WORKDIR /app

COPY package*.json ./
RUN npm install
COPY . .

ARG REACT_APP_API_BASE_URL
ENV REACT_APP_API_BASE_URL=${REACT_APP_API_BASE_URL}

RUN echo "Building React with API=${REACT_APP_API_BASE_URL}"
RUN npm run build

# Etapa 2: servire prin Nginx
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
