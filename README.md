# 🏭 FactoryPulse – Smart Industrial Workflow Management

**FactoryPulse** is a web-based system for optimizing industrial operations through intuitive task management, role-based dashboards, document storage, and real-time notifications.

## 📌 Project Overview

FactoryPulse is designed with industrial production needs in mind. It provides tailored interfaces for:
- **Admins**: Full control over orders, suppliers, workers, dashboards, and documents.
- **Workers**: Simple task views and tablet-friendly interfaces for shop floor usage.
- **Cooperators & Suppliers**: Access to relevant orders and delivery tracking.
- **Clients**: Easy order submission and tracking.

The system supports real-time Firebase notifications and secure document uploads, and follows principles of **functional minimalism**, **role-based access**, and **error prevention**.

---

## 🛠️ Development Setup

### 🔐 SSL Certificate for Firebase Push Notifications

> Required for Firebase messaging in development (especially on localhost)

To enable **push notifications** via Firebase on your local frontend, follow these steps to install the SSL certificate:

1. Navigate to the `frontend/ssl/` folder.
2. Double-click the certificate file (`server` or similar).
3. Follow the OS certificate wizard:
   - Choose `Install certificate`.
   - Select **Local Machine** (or **Current User** if permissions are restricted).
   - Browse to and select **Trusted Root Certification Authorities**.
   - Complete the installation wizard by clicking **Finish**.
4. You should see a success popup.
5. Restart your browser and run the frontend again.

This step is **mandatory** to allow Firebase push notifications on localhost.

---

## 🚀 Getting Started

### 🔧 Prerequisites

- Node.js (v18+)
- Angular CLI
- .NET SDK (for backend)
- SQL Server or Azure Cloud
- Firebase Project (for cloud messaging)
- Docker (optional, for containerized deployment)

### 📦 Installation

```bash
# Frontend setup
cd frontend
npm install

# Backend setup
cd ../backend
dotnet restore
