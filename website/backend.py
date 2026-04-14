from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib
import numpy as np

# --------------------------
# Load preprocessor and models
# --------------------------
preprocessor = joblib.load("preprocessor.joblib")
classification_model = joblib.load("classification_model.joblib")  # RandomForest
anomaly_model = joblib.load("anomaly_detection_model.joblib")      # IsolationForest
dbscan_model = joblib.load("dbscan_model.joblib")                  # DBSCAN

# Load original raw dataset for filling missing values
train_data = pd.read_csv("synthetic_fraud_dataset.csv")

numeric_cols = [
    'Transaction_Amount', 'Account_Balance', 'Daily_Transaction_Count',
    'Avg_Transaction_Amount_7d', 'Failed_Transaction_Count_7d',
    'Card_Age', 'Transaction_Distance', 'Risk_Score', 'Is_Weekend'
]

categorical_cols = [
    'Transaction_Type', 'Device_Type', 'Location',
    'Merchant_Category', 'Card_Type', 'Authentication_Method'
]

numeric_means = train_data[numeric_cols].mean()
categorical_modes = train_data[categorical_cols].mode().iloc[0]

# --------------------------
# Flask app with CORS
# --------------------------
app = Flask(__name__)
CORS(app)  # allow all origins

@app.route("/predict", methods=["POST"])
def predict_fraud():
    try:
        input_json = request.get_json()
        input_df = pd.DataFrame([input_json])

        # Fill missing numeric with mean
        for col in numeric_cols:
            if col not in input_df or pd.isnull(input_df[col][0]):
                input_df[col] = numeric_means[col]

        # Fill missing categorical with mode
        for col in categorical_cols:
            if col not in input_df or pd.isnull(input_df[col][0]):
                input_df[col] = categorical_modes[col]

        # Drop unused columns
        drop_cols = ['Transaction_ID', 'User_ID', 'Timestamp', 'Fraud_Label']
        for col in drop_cols:
            if col in input_df:
                input_df = input_df.drop(columns=[col])

        # Transform input using preprocessor
        X_encoded = preprocessor.transform(input_df)

        # --------------------------
        # Model predictions
        # --------------------------

        # 1. Classification model
        clf_prob = classification_model.predict_proba(X_encoded)[:, 1][0]

        # 2. IsolationForest anomaly detection
        iso_pred = anomaly_model.predict(X_encoded)[0]  # -1 = anomaly, 1 = normal
        iso_score = 1.0 if iso_pred == -1 else 0.0

        # 3. DBSCAN noise detection
        db_label = dbscan_model.fit_predict(X_encoded)
        db_score = 1.0 if db_label[0] == -1 else 0.0

        # Average as anomaly score
        anomaly_score = np.mean([clf_prob, iso_score, db_score])
        predicted_label = 1 if anomaly_score >= 0.5 else 0

        return jsonify({
            "predicted_label": int(predicted_label),
            "anomaly_score": float(anomaly_score),
            "model_probs": {
                "classification_model": float(clf_prob),
                "isolation_forest": float(iso_score),
                "dbscan_noise": float(db_score)
            }
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400

# --------------------------
# Run server
# --------------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
