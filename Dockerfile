FROM nginx:alpine
COPY . /usr/share/nginx/html
# Update the default nginx config to listen on port 8080 instead of 80 (Cloud Run expected port)
RUN sed -i 's/listen  *80;/listen 8080;/g' /etc/nginx/conf.d/default.conf
EXPOSE 8080
