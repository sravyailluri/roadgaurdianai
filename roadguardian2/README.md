# 🛣️ RoadGuardian AI

> **AI-Powered Highway Incident Management Platform for NHAI (National Highways Authority of India)**

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![OpenCV](https://img.shields.io/badge/OpenCV-4.8%2B-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white)](https://opencv.org/)
[![YOLOv11](https://img.shields.io/badge/YOLO-v11-00FFFF?style=for-the-badge&logo=ultralytics&logoColor=black)](https://docs.ultralytics.com/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15%2B-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

---

## 📌 Overview

**RoadGuardian AI** is an enterprise-grade highway incident management platform built for **NHAI** control rooms. Powered by Computer Vision and AI, it detects, verifies, and manages highway incidents (crashes, stalled vehicles, debris, wrong-way drivers) in real time—reducing emergency response latency from minutes to seconds.

---

## ✨ Core Capabilities

- 🚨 **Real-Time Incident Detection**: Autonomous detection of crashes, stationary vehicles, debris, and wrong-way drivers using YOLOv11 & ByteTrack.
- 🎯 **Temporal Verification**: Multi-frame sliding window validation that eliminates false alarms from brief stops or camera shake.
- 📹 **Cross-Camera Vehicle Tracking**: Continuously tracks target vehicles across adjacent CCTV gantries using deep visual ReID embeddings.
- 👁️ **Blind Spot Monitoring**: Predicts collisions and traffic anomalies in unmonitored zones between gantries using optical flow kinematics.
- 🔀 **Multimodal Sensor Fusion**: Fuses video feeds with acoustic sensors, weather indicators, and speed radar telemetry in the **Incident Intelligence Engine (IIE)**.
- 🔐 **Cryptographic Evidence Vault**: Automatically captures pre/post-roll video packages stamped with SHA-256 hashes for police and legal reporting.

---

## 🏗️ System Architecture

```mermaid
graph TB
    CCTV["🎥 CCTV Gantries & Sensors"] --> Vision["⚡ OpenCV + YOLOv11 + ByteTrack"]
    Vision --> ReID["🔁 Cross-Camera ReID & Blind Spot Monitor"]
    ReID --> IIE["🧠 Incident Intelligence Engine (IIE)"]
    IIE --> Dispatch["⚡ Decision & Dispatch Engine"]
    Dispatch --> API["🚀 FastAPI Async Backend"]
    API --> UI["🖥️ NHAI Tactical Dashboard"]
```

---

## 🔄 End-to-End Processing Pipeline

```
CCTV Stream ➔ OpenCV ➔ YOLOv11 ➔ ByteTrack ➔ Cross-Camera ReID ➔ Blind Spot Kinematics ➔ Multimodal Fusion ➔ IIE Engine ➔ Severity Rating ➔ Evidence Vault ➔ Decision Engine ➔ FastAPI ➔ Dashboard
```

---

## 🛠️ Complete Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, Vite, TailwindCSS, Lucide Icons, Leaflet GIS |
| **Backend** | Python 3.10+, FastAPI, Uvicorn, SQLAlchemy, Pydantic |
| **AI / Vision** | Ultralytics YOLOv11, ByteTrack, OpenCV, PyTorch, SciPy |
| **Database & Queue** | PostgreSQL / SQLite, Redis, MinIO / S3 Storage |
| **Deployment** | Docker Compose, NGINX |

---

## 🚀 Quick Start Guide

### 1. Backend Setup
```bash
cd backend
python -m venv venv
# Activate virtualenv (Linux: source venv/bin/activate | Windows: .\venv\Scripts\Activate.ps1)
pip install -r requirements.txt

# Launch FastAPI Server
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
- **Backend Base**: `http://127.0.0.1:8000`
- **Swagger Docs**: `http://127.0.0.1:8000/docs`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
- **Tactical Dashboard**: `http://127.0.0.1:3000`

---

## 📂 Project Structure

```
roadguardian/
├── backend/
│   ├── app/
│   │   ├── api/        # REST & WebSocket Endpoints
│   │   ├── iie/        # Incident Intelligence Engine (Detector, Verifier, ReID)
│   │   ├── fusion/     # Multimodal Sensor Fusion
│   │   ├── dispatch/   # Emergency Service Dispatch Logic
│   │   └── main.py     # FastAPI Server Entrypoint
│   ├── test_iie.py     # Verification Test Suite
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/ # CameraGrid, AlertPanel, GISMap, EvidenceViewer
    │   └── pages/      # Tactical Dashboard Views
    └── package.json
```

---

## 🌐 Key API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/cameras` | Fetch all CCTV stream feeds & operational status |
| `POST` | `/api/v1/cameras/process` | Submit stream for real-time AI analysis |
| `GET` | `/api/v1/incidents` | Query incidents by severity and status |
| `PATCH` | `/api/v1/incidents/{id}/triage` | Update triage state (Verified / False Alarm / Resolved) |
| `GET` | `/api/v1/evidence/{incident_id}` | Fetch video clip links and SHA-256 checksums |
| `WS` | `/ws/live-incidents` | Real-time WebSocket push notifications |

---

## 🎮 Simulation & Testing

Run the included verification scripts to test the AI pipeline locally:

```bash
cd backend
python test_iie.py          # Run IIE verification test suite
python demo_cross_camera.py # Simulate cross-camera ReID tracking
```

---

## 📜 License & Acknowledgements

- **License**: [MIT License](LICENSE)
- **Maintained by**: RoadGuardian AI Team for **NHAI Highway Operations**.
- **Special Thanks**: Ultralytics (YOLOv11), OpenCV, ByteTrack, and FastAPI.
