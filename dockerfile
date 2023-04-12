# build environment
FROM node:14-alpine as react-build
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
COPY package.json ./
COPY package-lock.json ./
RUN npm install
COPY . ./
CMD ["npm", "run", "build"]

# server environment
FROM nginx:stable-alpine
COPY --from=react-build /app/build /usr/share/nginx/html

COPY ./nginx/nginx.conf ./etc/nginx/conf.d/default.conf
EXPOSE 33060
CMD ["nginx", "-g", "daemon off;"]
