# Freya AI Image

An AI-powered image processing platform built with modern fullstack and cloud-native architecture.

Freya AI Image is a web-based image enhancement platform that allows users to upload images and apply real-time image processing effects such as sharpening, grayscale, black & white conversion, and image enhancement.

This project was built not only as an image processing application, but also as an end-to-end engineering project that demonstrates frontend development, backend API architecture, containerization, reverse proxy configuration, orchestration, and cloud deployment.

---

## Features

- Image upload and processing
- Real-time image preview
- Multiple image filters:
  - Sharpen
  - Grayscale
  - Black & White
  - Image enhancement
- Responsive user interface
- REST API architecture
- Docker containerization
- Nginx reverse proxy
- Kubernetes deployment
- Public access via Cloudflare Tunnel

---

## Tech Stack

### Frontend
- Svelte
- JavaScript

### Backend
- Node.js
- Express.js
- Sharp

### DevOps & Infrastructure
- Docker
- Nginx
- Kubernetes
- Minikube
- Cloudflare Tunnel

---

## Project Architecture

```txt
User
 ↓
Frontend (Svelte)
 ↓
Nginx Reverse Proxy
 ↓
Backend API (Express)
 ↓
Sharp Image Processing Engine
 ↓
Processed Image Output
```

Deployment flow:

```txt
Docker → Kubernetes → Minikube → Cloudflare Tunnel
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/FiyanGit12/freya-ai-image.git
cd freya-ai-image
```

---

## Local Development

### Frontend

```bash
cd fe
npm install
npm run dev
```

---

### Backend

```bash
cd be
npm install
npm run dev
```

---

## Run with Docker

```bash
docker-compose up --build
```

---

## Kubernetes Deployment

Start Minikube:

```bash
minikube start
```

Deploy services:

```bash
kubectl apply -f k8s/
```

Check running services:

```bash
kubectl get pods
kubectl get svc
```

---

## Public Access

This project is publicly exposed using Cloudflare Tunnel.

Benefits:

- Secure HTTPS access
- No port forwarding required
- Easy public sharing

---

## Future Improvements

- User authentication
- Image history
- Cloud storage
- Batch image processing
- AI upscaling
- CI/CD pipeline