# # Utiliser l'image de base Nginx
# FROM nginx:alpine

# # Supprimer la configuration par défaut
# RUN rm /etc/nginx/conf.d/default.conf

# # Copier le fichier de configuration nginx personnalisé dans conf.d/
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# # Exposer le port 80
# EXPOSE 80

# # Démarrer Nginx
# CMD ["nginx", "-g", "daemon off;"]
# Utiliser l'image de base Nginx
FROM nginx:alpine

# Copier le fichier de configuration template
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

# Exposer le port 80
EXPOSE 80

# Démarrer Nginx (le entrypoint officiel va remplacer les variables automatiquement)
CMD ["nginx", "-g", "daemon off;"]
