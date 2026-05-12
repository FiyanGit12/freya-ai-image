# Freya AI Image

Platform pemrosesan gambar berbasis AI yang dibangun dengan arsitektur fullstack modern dan cloud-native.

Freya AI Image adalah platform peningkatan gambar berbasis web yang memungkinkan pengguna mengunggah gambar dan menerapkan berbagai efek pemrosesan secara langsung, seperti penajaman, grayscale, konversi hitam-putih, peningkatan kualitas, dan berbagai filter lainnya.

Proyek ini dibangun tidak hanya sebagai aplikasi pemrosesan gambar, tetapi juga sebagai proyek rekayasa end-to-end yang mendemonstrasikan pengembangan frontend, arsitektur backend API, containerisasi, konfigurasi reverse proxy, orkestrasi, dan deployment cloud.

---

## Fitur

- Upload dan pemrosesan gambar
- Pratinjau gambar secara langsung
- 10 mode filter gambar:
  - Sharpen – Mempertajam detail gambar
  - Denoise – Mengurangi noise pada gambar
  - Upscale – Memperbesar resolusi 2x
  - Vivid – Meningkatkan saturasi dan kecerahan
  - B&W – Konversi hitam-putih berkualitas tinggi
  - Warm – Efek hangat kemerahan
  - Cool – Efek dingin kebiruan
  - Vintage – Efek foto klasik/sepia
  - Fade – Efek matte dengan warna pudar
  - Drama – Kontras tinggi, warna dramatis
- Antarmuka pengguna yang responsif
- Arsitektur REST API
- Containerisasi Docker
- Reverse proxy Nginx
- Deployment Kubernetes
- Akses publik via Cloudflare Tunnel

---

## Tech Stack

### Frontend
- Svelte 5
- Vite
- TailwindCSS 4

### Backend
- Node.js 20
- Express.js
- Sharp (libvips)

### DevOps & Infrastruktur
- Docker
- Nginx
- Kubernetes
- Minikube
- Cloudflare Tunnel

---

## Arsitektur Proyek

```txt
Pengguna
   ↓
Frontend (Svelte + Nginx)
   ↓
Kubernetes Ingress / Reverse Proxy
   ↓
Backend API (Express.js)
   ↓
Sharp Image Processing Engine
   ↓
Output Gambar Hasil Pemrosesan
```

Alur deployment:

```txt
Docker Build → Kubernetes (Minikube) → Cloudflare Tunnel → Publik
```

Arsitektur 2 Service di Kubernetes:

```txt
Kubernetes Ingress
   |
   |-- /api/*  --> backend-service (Node.js, Port 4000)
   |
   \-- /       --> frontend-service (Nginx + Svelte, Port 80)
```

---

## Instalasi

### Clone Repository

```bash
git clone https://github.com/FiyanGit12/freya-ai-image.git
cd freya-ai-image
```

---

## Development Lokal

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

---

## Jalankan dengan Docker Compose

```bash
docker compose up --build
```

Akses aplikasi di: `http://localhost`
Akses API di: `http://localhost:4000/api/health`

---

## Deployment Kubernetes dengan Minikube

### Di Linux / Kali Linux

**1. Mulai Minikube**
```bash
minikube start --driver=docker
minikube addons enable ingress
```

**2. Build image ke dalam Minikube**
```bash
eval $(minikube docker-env)
docker build -t freya-backend:latest ./backend
docker build -t freya-frontend:latest ./frontend
```

**3. Deploy ke Kubernetes**
```bash
kubectl apply -f k8s/manifests.yaml
kubectl get pods --watch
```

**4. Akses aplikasi**
```bash
minikube service frontend-service
```

---

### Di Windows (PowerShell)

**1. Mulai Minikube**
```powershell
minikube start --driver=docker
minikube addons enable ingress
```

**2. Build image ke dalam Minikube**
```powershell
minikube docker-env --shell powershell | Invoke-Expression
docker build -t freya-backend:latest ./backend
docker build -t freya-frontend:latest ./frontend
```

**3. Deploy ke Kubernetes**
```powershell
kubectl apply -f k8s/manifests.yaml
kubectl get pods --watch
```

**4. Akses aplikasi**
```powershell
minikube service frontend-service
```

---

## Cek Status Layanan

```bash
# Cek semua pod berjalan
kubectl get pods

# Cek semua service
kubectl get svc

# Cek ingress
kubectl get ingress

# Cek health backend
curl http://$(minikube ip):4000/api/health
```

---

## Akses Publik

Proyek ini dapat diakses secara publik menggunakan Cloudflare Tunnel.

Keunggulan:
- Akses HTTPS yang aman
- Tidak perlu port forwarding
- Mudah dibagikan secara publik

---

## Rencana Pengembangan

- Autentikasi pengguna
- Riwayat pemrosesan gambar
- Penyimpanan cloud (S3/R2)
- Pemrosesan gambar secara batch
- AI upscaling resolusi tinggi
- CI/CD pipeline otomatis