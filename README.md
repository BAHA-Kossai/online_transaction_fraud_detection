# 🛡️ Online Transaction Fraud Detection System

## 📌 Project Overview
The Online Transaction Fraud Detection System is a machine learning-based web application designed to detect fraudulent transactions and generate a fraud risk score (0–100%). It combines data preprocessing, feature engineering, dimensionality reduction, clustering, classification, and anomaly detection techniques to improve prediction accuracy. A Flask backend provides a REST API for predictions, while a React frontend allows users to input transaction data and receive real-time fraud analysis.

---

## 🚀 Key Features
- Data cleaning and preprocessing pipeline
- Feature engineering and transformation
- Dimensionality reduction techniques
- Clustering for pattern discovery
- Classification-based fraud detection
- Anomaly detection using Isolation Forest and DBSCAN
- Flask API backend for real-time prediction
- React frontend interface
- Fraud risk scoring system (0–100%)

---

## 🏗️ Project Structure
online_transaction_fraud_detection/
│
├── cleaning_preprocessing.ipynb
├── dimensionality_reduction.ipynb
├── fraud_anomaly_detection.ipynb
├── synthetic_fraud_dataset.csv
│
└── website/
    ├── backend.py
    ├── my-app/               (React frontend)
    ├── preprocessor.joblib
    ├── classification_model.joblib
    ├── anomaly_detection_model.joblib
    ├── dbscan_model.joblib
    ├── synthetic_fraud_dataset.csv

---

## 🧠 Machine Learning Pipeline
Data Processing:
- Missing values handled using mean (numeric) and mode (categorical)
- Encoding and preprocessing pipeline applied

Models Used:
- Random Forest Classifier for fraud detection
- Isolation Forest for anomaly detection
- DBSCAN for outlier detection

Final Fraud Score:
The final risk score is computed using:
- Classification probability
- Anomaly detection output
- Clustering-based noise detection

---

## 🌐 Backend (Flask API)

Endpoint:
POST /predict

Input Example:
{
  "Transaction_Amount": 100,
  "Account_Balance": 5000,
  "Transaction_Type": "Online",
  "Device_Type": "Mobile"
}

Output Example:
{
  "predicted_label": 1,
  "anomaly_score": 0.87,
  "model_probs": {
    "classification_model": 0.91,
    "isolation_forest": 1,
    "dbscan_noise": 0
  }
}

---

## 💻 Frontend (React)
Location:
website/my-app

Features:
- Transaction input form
- Real-time fraud prediction
- Risk score visualization
- Communication with Flask backend API

---

## ⚙️ Installation & Setup

1. Create Python environment:
python -m venv venv
venv\Scripts\activate

2. Install dependencies:
pip install flask flask-cors pandas numpy joblib scikit-learn

3. Run notebooks (dataset must be in same directory):
synthetic_fraud_dataset.csv
Run in order:
- cleaning_preprocessing.ipynb
- dimensionality_reduction.ipynb
- fraud_anomaly_detection.ipynb

4. Run Flask backend:
cd website
python backend.py

Server runs at:
http://0.0.0.0:5000/

5. Run React frontend:
cd website/my-app
npm install
npm run dev

---

## 🔗 System Workflow
React UI → Flask API → ML Models → Fraud Prediction → Risk Score

---

## 🧪 Technologies Used

Backend:
- Python
- Flask
- Pandas
- NumPy
- Scikit-learn
- Joblib

Frontend:
- React
- JavaScript
- HTML/CSS

Machine Learning:
- Random Forest
- Isolation Forest
- DBSCAN
- Feature Engineering
- Dimensionality Reduction

---

## 🔐 Notes
- Backend and frontend must run in separate terminals
- All model files must be inside the `website` directory
- CORS enabled for frontend-backend communication

---

## 🚀 Future Improvements
- Cloud deployment (AWS / Render / Docker)
- Real-time fraud detection pipeline
- Deep learning models
- Authentication system
- Analytics dashboard

---

## 👨‍💻 Author
Developed as part of Data Mining & Machine Learning coursework (2026)
