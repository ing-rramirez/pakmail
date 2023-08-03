# server environment
FROM nginx:stable-alpine
COPY ./build /usr/share/nginx/html

COPY ./nginx/nginx.conf ./etc/nginx/conf.d/default.conf
EXPOSE 33060
CMD ["nginx", "-g", "daemon off;"]
