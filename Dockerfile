
FROM php:8.4-apache AS production

WORKDIR /var/www/html

# ==========================================
# 1. Install PHP and system dependencies
# ==========================================

RUN apt-get update && apt-get install -y \
    ca-certificates \
    curl \
    git \
    unzip \
    gnupg \
    libzip-dev \
    libicu-dev \
    libpng-dev \
    libjpeg62-turbo-dev \
    libfreetype6-dev \
    && docker-php-ext-configure gd \
        --with-freetype \
        --with-jpeg \
    && docker-php-ext-install \
        pdo_mysql \
        bcmath \
        intl \
        gd \
        zip \
        opcache

# ==========================================
# 2. Install Node.js 22 and npm
# ==========================================

RUN curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs \
    && node --version \
    && npm --version

# ==========================================
# 3. Install Composer
# ==========================================

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# ==========================================
# 4. Copy Laravel application
# ==========================================

COPY . .

# ==========================================
# 5. Install PHP dependencies
# ==========================================

RUN composer install \
    --no-dev \
    --no-interaction \
    --prefer-dist \
    --optimize-autoloader


# ==========================================
# 6. Build frontend assets
# ==========================================

RUN npm ci
RUN npm run build

# ==========================================
# 7. Configure Apache
# ==========================================

RUN a2enmod rewrite headers

ENV APACHE_DOCUMENT_ROOT=/var/www/html/public

RUN sed -ri \
    -e 's!/var/www/html!/var/www/html/public!g' \
    /etc/apache2/sites-available/000-default.conf

RUN sed -ri 's/Listen 80/Listen 10000/' /etc/apache2/ports.conf \
    && sed -ri 's/<VirtualHost \*:80>/<VirtualHost *:10000>/' \
    /etc/apache2/sites-available/000-default.conf

RUN printf '%s\n' \
    '<Directory /var/www/html/public>' \
    '    AllowOverride All' \
    '    Require all granted' \
    '</Directory>' \
    > /etc/apache2/conf-available/laravel.conf \
    && a2enconf laravel

# ==========================================
# 8. Laravel permissions and PHP config
# ==========================================

RUN chown -R www-data:www-data storage bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache

RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"

EXPOSE 10000

CMD ["bash", "-c", "php artisan migrate --force && apache2-foreground"]
