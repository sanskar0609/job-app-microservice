# 🚀 Kubernetes Deployment Guide — Job Application Microservices

## 📁 Project Structure

```
job-application-micro/
├── k8s/                                ← All Kubernetes manifests
│   ├── 00-namespace.yml               # Namespace: job-app
│   ├── 01-postgres-secret.yml         # DB credentials (base64-encoded)
│   ├── 02-configmap.yml               # App configuration
│   ├── 03-postgres.yml                # PostgreSQL PVC + Deployment + Service
│   ├── 04-postgres-init-job.yml       # One-time DB creation job
│   ├── 05-jobms.yml                   # Job MS Deployment + Service  (port 7072)
│   ├── 06-companyms.yml               # Company MS Deployment + Service (port 7073)
│   ├── 07-reviewms.yml                # Review MS Deployment + Service  (port 7074)
│   ├── 08-frontend.yml                # React Frontend Deployment + Service
│   ├── 09-ingress.yml                 # Nginx Ingress (single entry point)
│   └── 10-hpa.yml                     # Horizontal Pod Autoscalers
│
├── job-app microservice/
│   ├── jobms/Dockerfile               <- build image for jobms
│   ├── companyms/Dockerfile           <- build image for companyms
│   └── reviewms/Dockerfile            <- build image for reviewms
│
└── job_microservice_frontend/
    ├── Dockerfile                     <- build image for React app
    └── nginx.conf                     <- Nginx SPA + proxy config
```

---

## Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Docker Desktop | >= 24 | https://www.docker.com/products/docker-desktop |
| kubectl | >= 1.28 | https://kubernetes.io/docs/tasks/tools/ |
| minikube (local) | >= 1.32 | https://minikube.sigs.k8s.io/docs/ |
| Docker Hub account | - | https://hub.docker.com |

---

## Step 1 — Start Local Kubernetes Cluster (Minikube)

```bash
minikube start --cpus=4 --memory=6144 --disk-size=20g
minikube addons enable ingress
minikube addons enable metrics-server
kubectl cluster-info
kubectl get nodes
```

---

## Step 2 — Build Docker Images

Replace `your-dockerhub-username` with your actual Docker Hub username in all commands below AND in the k8s YAML files (05-jobms.yml, 06-companyms.yml, 07-reviewms.yml, 08-frontend.yml).

**Build Job Microservice:**
```bash
cd "job-app microservice/jobms"
docker build -t your-dockerhub-username/jobms:latest .
```

**Build Company Microservice:**
```bash
cd "job-app microservice/companyms"
docker build -t your-dockerhub-username/companyms:latest .
```

**Build Review Microservice:**
```bash
cd "job-app microservice/reviewms"
docker build -t your-dockerhub-username/reviewms:latest .
```

**Build Frontend:**
```bash
cd job_microservice_frontend
docker build -t your-dockerhub-username/job-frontend:latest .
```

---

## Step 3 — Push Images to Docker Hub

```bash
docker login
docker push your-dockerhub-username/jobms:latest
docker push your-dockerhub-username/companyms:latest
docker push your-dockerhub-username/reviewms:latest
docker push your-dockerhub-username/job-frontend:latest
```

Minikube tip — load images locally instead of pushing:
```bash
minikube image load your-dockerhub-username/jobms:latest
minikube image load your-dockerhub-username/companyms:latest
minikube image load your-dockerhub-username/reviewms:latest
minikube image load your-dockerhub-username/job-frontend:latest
```

---

## Step 4 — Update Image Names in YAML Files

Edit these files and replace `your-dockerhub-username`:
- k8s/05-jobms.yml
- k8s/06-companyms.yml
- k8s/07-reviewms.yml
- k8s/08-frontend.yml

---

## Step 5 — Deploy to Kubernetes (in order)

```bash
# Navigate to project root
cd d:\springboot\job-application-micro

# 1. Namespace
kubectl apply -f k8s/00-namespace.yml

# 2. Secrets and Config
kubectl apply -f k8s/01-postgres-secret.yml
kubectl apply -f k8s/02-configmap.yml

# 3. PostgreSQL
kubectl apply -f k8s/03-postgres.yml
kubectl rollout status deployment/postgres -n job-app

# 4. Database Init Job
kubectl apply -f k8s/04-postgres-init-job.yml
kubectl wait --for=condition=complete job/postgres-db-init -n job-app --timeout=120s

# 5. Microservices
kubectl apply -f k8s/05-jobms.yml
kubectl apply -f k8s/06-companyms.yml
kubectl apply -f k8s/07-reviewms.yml

# 6. Frontend
kubectl apply -f k8s/08-frontend.yml

# 7. Ingress
kubectl apply -f k8s/09-ingress.yml

# 8. HPA (optional)
kubectl apply -f k8s/10-hpa.yml
```

**Deploy all at once:**
```bash
kubectl apply -f k8s/
```

---

## Step 6 — Verify Deployment

```bash
kubectl get pods -n job-app
kubectl get services -n job-app
kubectl get ingress -n job-app
kubectl get hpa -n job-app
kubectl get pvc -n job-app
```

**Expected output:**
```
NAME                READY   STATUS    RESTARTS
postgres-xxxxx      1/1     Running   0
jobms-xxxxx         1/1     Running   0
companyms-xxxxx     1/1     Running   0
reviewms-xxxxx      1/1     Running   0
frontend-xxxxx      1/1     Running   0
```

---

## Step 7 — Access the Application

**Option A: Port Forward (quickest)**
```bash
kubectl port-forward service/frontend-service 8080:80 -n job-app
```
Open: http://localhost:8080

**Option B: Minikube Tunnel**
```bash
minikube tunnel
```
Then add to hosts file (C:\Windows\System32\drivers\etc\hosts):
```
<minikube-ip>   job-app.local
```
Open: http://job-app.local

---

## Step 8 — Service Port Reference

| Service | Internal DNS | Port |
|---------|-------------|------|
| PostgreSQL | postgres-service | 5432 |
| Job MS | jobms-service | 7072 |
| Company MS | companyms-service | 7073 |
| Review MS | reviewms-service | 7074 |
| Frontend | frontend-service | 80 |

---

## Troubleshooting

**View logs:**
```bash
kubectl logs -f deployment/jobms -n job-app
kubectl logs -f deployment/companyms -n job-app
kubectl logs -f deployment/reviewms -n job-app
kubectl logs -f deployment/postgres -n job-app
```

**Describe pod for events:**
```bash
kubectl describe pod <pod-name> -n job-app
```

**Shell into a pod:**
```bash
kubectl exec -it deployment/jobms -n job-app -- /bin/sh
```

**Connect to PostgreSQL:**
```bash
kubectl exec -it deployment/postgres -n job-app -- psql -U SANSKAR -d job
```

**CrashLoopBackOff solutions:**
1. Wrong image name — verify Docker Hub image name in yml files
2. DB not ready — initContainer handles this; run `kubectl describe pod`
3. Missing health endpoint — remove `livenessProbe`/`readinessProbe` from yml if Actuator is not added

**Add Spring Boot Actuator (needed for health probes):**

Add to pom.xml:
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Add to application.properties:
```properties
management.endpoints.web.exposure.include=health
management.endpoint.health.show-details=always
```

If you don't add Actuator, remove the `livenessProbe` and `readinessProbe` sections from the yml files.

---

## Rolling Updates

```bash
# Push new image version
docker push your-dockerhub-username/jobms:v2

# Update deployment
kubectl set image deployment/jobms jobms=your-dockerhub-username/jobms:v2 -n job-app

# Or rolling restart (re-pulls latest)
kubectl rollout restart deployment/jobms -n job-app

# Watch progress
kubectl rollout status deployment/jobms -n job-app
```

---

## Tear Down

```bash
# Delete all resources
kubectl delete namespace job-app

# Stop minikube
minikube stop

# Delete cluster
minikube delete
```

---

## Cloud Deployment (GKE Example)

```bash
# Create cluster
gcloud container clusters create job-app-cluster \
  --num-nodes=3 --region=us-central1

# Get credentials
gcloud container clusters get-credentials job-app-cluster --region=us-central1

# Deploy (same as local)
kubectl apply -f k8s/

# Get external IP
kubectl get service frontend-service -n job-app
```

---

## Architecture

```
                    Internet
                        |
                 [Nginx Ingress]
                 job-app.local
                  /    |    \
           /jobs  /companies  /reviews
              /        |          \
        [jobms]    [companyms]  [reviewms]
        port:7072  port:7073    port:7074
            \          |          /
             [postgres-service:5432]
                      |
                [postgres PVC 2Gi]

         [Frontend :80]
          (React + Nginx)
```
