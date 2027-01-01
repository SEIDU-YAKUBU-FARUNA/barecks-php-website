#!/bin/sh
set -e
export PORT="${PORT:-8080}"
# mod_php needs prefork, and Apache refuses to start with a second MPM enabled.
rm -f /etc/apache2/mods-enabled/mpm_event.* /etc/apache2/mods-enabled/mpm_worker.*
# Signs admin login tokens. Set API_SECRET to keep logins across restarts.
export API_SECRET="${API_SECRET:-$(head -c 32 /dev/urandom | base64)}"
sed -i "s/^Listen .*/Listen ${PORT}/" /etc/apache2/ports.conf
# A mounted volume starts out owned by root.
chown -R www-data:www-data /srv/backend/news_app/uploads
php /srv/init.php
exec apache2-foreground
