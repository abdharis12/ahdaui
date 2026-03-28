FROM dunglas/frankenphp:latest

# Install system dependencies required by Laravel and Postgres driver
RUN apt-get update && apt-get install -y --no-install-recommends \
    bash \
    git \
    curl \
    libicu-dev \
    libzip-dev \
    libonig-dev \
    libpq-dev \
    libxml2-dev \
    zlib1g-dev \
    libfreetype6-dev \
    libpng-dev \
    libwebp-dev \
    libxpm-dev \
    libjpeg-dev \
    build-essential \
  && rm -rf /var/lib/apt/lists/*

# Install extensions and tools
RUN install-php-extensions pdo pdo_pgsql pgsql pcntl bcmath opcache zip exif gd intl

WORKDIR /app

# Composer (if not available in base image)
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

COPY . .
RUN composer install --no-dev --prefer-dist --no-progress --no-suggest --optimize-autoloader

# Have app key in .env; this is okay for local/dev usage
RUN php artisan key:generate --ansi --force

EXPOSE 8000
