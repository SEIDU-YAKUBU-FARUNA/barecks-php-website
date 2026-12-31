FROM node:22-slim AS web
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# The site and the PHP API share one domain.
ENV VITE_API_URL=/barecks-api
RUN npm run build

FROM php:8.3-apache
RUN docker-php-ext-install pdo_mysql
COPY --from=web /app/dist /var/www/html
COPY barecks-php-backend /srv/backend
COPY docker/apache.conf /etc/apache2/sites-available/000-default.conf
COPY docker/php.ini /usr/local/etc/php/conf.d/app.ini
COPY docker/init.php docker/start.sh /srv/
RUN mkdir -p /srv/backend/news_app/uploads
CMD ["sh", "/srv/start.sh"]
