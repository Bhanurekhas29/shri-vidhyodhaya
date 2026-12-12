# ---- 1. Build the React site ----
FROM node:22-alpine AS build
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# ---- 2. Apache + PHP serves the site, the API and the images ----
FROM php:8.3-apache
RUN apt-get update \
 && apt-get install -y --no-install-recommends libpng-dev libjpeg-dev libwebp-dev libzip-dev libexif-dev ca-certificates \
 && docker-php-ext-configure gd --with-jpeg --with-webp \
 && docker-php-ext-install -j"$(nproc)" gd pdo_mysql zip exif \
 && a2enmod rewrite headers alias \
 && rm -rf /var/lib/apt/lists/*

# Our own Apache setup replaces the default site and port settings
# (ports.conf is emptied, not deleted: apache2.conf still includes it)
RUN rm -f /etc/apache2/sites-enabled/000-default.conf && : > /etc/apache2/ports.conf
COPY docker/apache.conf /etc/apache2/conf-enabled/site.conf

COPY --from=build /app/dist /var/www/site
COPY backend /var/www/backend
# Settings come from environment variables (config.example.php reads them)
RUN cp /var/www/backend/config/config.example.php /var/www/backend/config/config.php \
 && mkdir -p /var/www/backend/logs \
 && chown -R www-data:www-data /var/www/backend/media /var/www/backend/logs

ENV PORT=10000
EXPOSE 10000
