# 🛒 E-Commerce Microservices – Déploiement Kubernetes avec Nginx API Gateway

Ce projet implémente une **architecture e-commerce microservices complète déployée sur Kubernetes**, comprenant :

- ✅ PostgreSQL (StatefulSet) pour les données relationnelles
- ✅ MongoDB (StatefulSet) pour les données documentaires
- ✅ Authentication Service (Node.js + JWT)
- ✅ Product Service (Go)
- ✅ Order Service (Node.js)
- ✅ Frontend React avec configuration dynamique
- ✅ API Gateway Nginx (Reverse Proxy + Route Protection)
- ✅ Déploiement automatisé via script Bash

Le déploiement est entièrement orchestré par le script `deploy.sh`.

---
```

## 🏗️ Architecture Globale
[ Frontend (React) ]
|
| (API Calls)
v
[ NGINX API GATEWAY ]
|
|----> /api/auth ----> [ Auth Service ]
|
|----> /api/products -> [ Product Service ]
|
|----> /api/orders ---> [ Order Service ]
|
|----> /static -------> [ Static Files ]
|
v
[ PostgreSQL ] [ MongoDB ]

```

---

## 📁 Structure du Projet
.
├── deploy.sh
└── K8s/
├── namespace.yml
├── PostgreSQL/
│ ├── postgres-config.yml
│ ├── postgres-secret.yml
│ ├── postgres-headless.yml
│ └── postgres-statefulset.yml
├── MongoDB/
│ ├── mongo-config.yml
│ ├── mongo-secret.yml
│ ├── mongo-headless.yml
│ └── mongo-statefulset.yml
├── auth-service/
│ ├── auth-deployment.yml
│ └── auth-service.yml
├── product-service/
│ ├── product-deployment.yml
│ └── product-service.yml
├── order-service/
│ ├── order-deployment.yml
│ └── order-service.yml
├── Nginx/
│ ├── nginx-conf.yml
│ ├── nginx-deployment.yml
│ └── nginx-service.yml
└── front/
├── frontend-config.yml
├── front-deployment.yml
└── front-service.yml

text

## ⚙️ Prérequis

- Kubernetes fonctionnel (Minikube, K3s, AKS, EKS, etc.)
- `kubectl` installé et configuré
- Docker installé (pour rebuild des images si nécessaire)
- Bash (Linux, macOS ou WSL)

Vérification :

```bash
kubectl get nodes
▶️ Déploiement Automatique
1️⃣ Rendre le script exécutable :

bash
chmod +x deploy.sh
2️⃣ Lancer le déploiement complet :

bash
./deploy.sh
Paramètres optionnels :

bash
NAMESPACE=production K8S_DIR=./manifests ./deploy.sh
🧠 Fonctionnement du Script de Déploiement
Le script deploy.sh exécute automatiquement les étapes suivantes :

Vérification du cluster Kubernetes - Vérifie l'accessibilité

Création du namespace - microservices par défaut

Déploiement des bases de données :

PostgreSQL avec StatefulSet + volumes persistants

MongoDB avec StatefulSet + volumes persistants

Déploiement des microservices :

Authentication Service

Product Service

Order Service

Déploiement du Frontend - Application React

Configuration de l'API Gateway - Nginx avec routage dynamique

Vérifications finales - Statut des pods, services et PVC

⚙️ Gestion Avancée des Services
🔐 Authentication Service
Gestion des utilisateurs et rôles

Génération et validation JWT

Routes protégées intégrées à Nginx

Stockage des utilisateurs dans MongoDB

📦 Product Service (Go)
CRUD complet des produits

Gestion des catégories et inventaire

Upload et gestion d'images

API optimisée pour performance

🛒 Order Service
Création et suivi des commandes

Intégration avec Product Service

Historique des transactions

Notifications (à implémenter)

🌐 Frontend Runtime Configuration
Le frontend utilise une configuration injectée au runtime :

javascript
// Généré dynamiquement depuis ConfigMap
window.__APP_CONFIG__ = {
  API_GATEWAY_URL: "http://api-gateway-service:80",
  AUTH_ENABLED: true,
  VERSION: "1.0.0"
};
✅ Avantages :

Une seule image Docker pour tous les environnements

Modification de configuration sans recompilation

Variables d'environnement sécurisées via ConfigMap

🔄 API Gateway Nginx Dynamique
L'API Gateway utilise une configuration template :

nginx
# Variables injectées depuis ConfigMap
set $auth_service_url    http://auth-service:3000;
set $product_service_url http://product-service:8080;
set $order_service_url   http://order-service:3001;
Fonctions principales :

Routage intelligent vers les microservices

Protection JWT pour les routes sensibles

Gestion CORS centralisée

Cache et optimisation des requêtes

Load balancing intégré

Health checks automatiques

✅ Toute la communication externe passe par Nginx
✅ Isolation des microservices
✅ Monitoring centralisé

🗄️ Configuration des Bases de Données
PostgreSQL
ConfigMap : Port, nom de base, paramètres de connexion

Secret : Identifiants chiffrés

StatefulSet : Persistence garantie

Headless Service : Discovery interne

MongoDB
ConfigMap : Configuration répliquée

Secret : Authentification

StatefulSet avec volumes persistants

Accès documentaire optimisé

✅ Vérification Après Déploiement
bash
# Vérification des pods
kubectl get pods -n microservices

# Vérification des services
kubectl get svc -n microservices

# Vérification des volumes persistants
kubectl get pvc -n microservices

# Vérification des logs Nginx
kubectl logs deployment/api-gateway -n microservices

# Vérification de la santé des services
curl http://<node-ip>:<node-port>/health
🌐 Accès à l'Application
Frontend : Service NodePort ou LoadBalancer

API Gateway : Point d'entrée unique (port 80 interne)

Microservices : Accessibles uniquement via l'API Gateway

Bases de données : Isolation totale (pas d'accès direct depuis l'extérieur)

🔐 Sécurité de l'Architecture
Isolation par namespace - Séparation des environnements

Secrets Kubernetes - Gestion sécurisée des credentials

API Gateway unique - Point d'entrée contrôlé

Protection JWT - Authentification centralisée

CORS managé - Sécurité des requêtes cross-origin

Communication interne chiffrée - Service mesh prêt

🎯 Objectifs du Projet
✅ Architecture Cloud-Native - Conforme aux 12 facteurs

✅ Indépendance des services - Déploiement et scaling indépendants

✅ API Gateway dynamique - Configuration sans rebuild

✅ Frontend configurable - Adaptable à tout environnement

✅ Persistence garantie - StatefulSets avec volumes

✅ Sécurité renforcée - JWT + isolation Kubernetes

✅ Déploiement DevOps - Automatisation complète

📊 Monitoring et Maintenance
Commandes utiles :
bash
# Redémarrer un service spécifique
kubectl rollout restart deployment/auth-service -n microservices

# Scale des services
kubectl scale deployment/product-service --replicas=3 -n microservices

# Backup des bases de données
kubectl exec -it postgres-0 -n microservices -- pg_dumpall > backup.sql

# Mise à jour progressive
kubectl set image deployment/front-service front-container=myapp:v2.0
Logs centralisés :
bash
# Suivi des logs en temps réel
kubectl logs -f deployment/api-gateway -n microservices

# Logs combinés de tous les services
kubectl logs -l app=backend -n microservices --tail=50
🔧 Dépannage
Problèmes courants et solutions :
Pods en état Pending :

bash
kubectl describe pod <pod-name> -n microservices
kubectl get events -n microservices --sort-by='.lastTimestamp'
Erreurs de connexion aux bases de données :

bash
kubectl logs deployment/auth-service -n microservices
kubectl exec -it postgres-0 -n microservices -- psql -U postgres
API Gateway ne route pas correctement :

bash
kubectl exec -it deployment/api-gateway -n microservices -- cat /etc/nginx/nginx.conf
kubectl get configmap nginx-conf -n microservices -o yaml
Frontend ne se connecte pas à l'API :

bash
kubectl logs deployment/front-service -n microservices
curl http://localhost:<node-port>/config.js
📈 Scaling et Performance
Scaling horizontal :
bash
# Augmenter les réplicas d'un service
kubectl scale deployment/product-service --replicas=5 -n microservices

# Autoscaling automatique (si HPA configuré)
kubectl autoscale deployment/order-service --cpu-percent=80 --min=2 --max=10 -n microservices
Optimisations recommandées :
Resource Limits : Définir requests/limits pour chaque service

Liveness/Readiness Probes : Configurer des health checks

Network Policies : Isoler le trafic réseau

Persistent Volume Storage Class : Utiliser SSD pour les bases de données

🔄 Mise à Jour Continue
Workflow de déploiement :
bash
# 1. Mettre à jour l'image Docker
docker build -t myapp/auth-service:v2.0 ./auth-service

# 2. Mettre à jour le déploiement
kubectl set image deployment/auth-service auth-service=myapp/auth-service:v2.0 -n microservices

# 3. Surveiller le rollout
kubectl rollout status deployment/auth-service -n microservices

# 4. Rollback si nécessaire
kubectl rollout undo deployment/auth-service -n microservices
🤝 Contribution
Structure du développement :
text
feature/              # Nouvelle fonctionnalité
├── service-changes/  # Modifications du service
├── k8s-updates/      # Mise à jour des manifests
└── documentation/    # Documentation associée
Convention de commits :
feat: : Nouvelle fonctionnalité

fix: : Correction de bug

docs: : Documentation

chore: : Maintenance (scripts, outils)

refactor: : Refactorisation sans changement fonctionnel

📚 Ressources Utiles
Documentation :
Kubernetes Official Docs

Nginx Ingress Controller

PostgreSQL on Kubernetes

MongoDB Enterprise Operator

Outils recommandés :
k9s : Terminal UI pour Kubernetes

Lens : IDE Kubernetes

Octant : Dashboard pour développeurs

Helm : Package manager pour Kubernetes

✅ Conclusion
Ce projet démontre une architecture e-commerce professionnelle avec :

Microservices scalables - Développement et déploiement indépendants

API Gateway intelligent - Routage, sécurité et optimisation

Configuration dynamique - Adaptabilité aux différents environnements

Persistence garantie - Bases de données avec haute disponibilité

Sécurité renforcée - Multi-couches (K8s + JWT + CORS)

Automatisation DevOps - Déploiement reproductible et fiable

L'architecture est prête pour la production avec des capacités de scaling horizontal, monitoring intégré et procédures de rollback automatisées.

