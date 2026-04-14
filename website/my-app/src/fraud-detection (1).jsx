import React, { useState } from 'react';
import { AlertCircle, Shield, CheckCircle, XCircle, CreditCard, Loader2 } from 'lucide-react';

export default function FraudDetectionApp() {
  const [formData, setFormData] = useState({
    Transaction_Amount: '',
    Transaction_Type: 'purchase',
    Account_Balance: '',
    Device_Type: 'mobile',
    Location: 'Algiers',
    Merchant_Category: 'electronics',
    IP_Address_Flag: 0,
    Previous_Fraudulent_Activity: 0,
    Daily_Transaction_Count: '',
    Avg_Transaction_Amount_7d: '',
    Failed_Transaction_Count_7d: '',
    Card_Type: 'debit',
    Card_Age: '',
    Transaction_Distance: '',
    Authentication_Method: 'OTP',
    Risk_Score: '',
    Is_Weekend: 0
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || '' : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const payload = {
        ...formData,
        Transaction_Amount: parseFloat(formData.Transaction_Amount),
        Account_Balance: parseFloat(formData.Account_Balance),
        Daily_Transaction_Count: parseInt(formData.Daily_Transaction_Count),
        Avg_Transaction_Amount_7d: parseFloat(formData.Avg_Transaction_Amount_7d),
        Failed_Transaction_Count_7d: parseInt(formData.Failed_Transaction_Count_7d),
        Card_Age: parseInt(formData.Card_Age),
        Transaction_Distance: parseFloat(formData.Transaction_Distance),
        Risk_Score: parseFloat(formData.Risk_Score),
        IP_Address_Flag: parseInt(formData.IP_Address_Flag),
        Previous_Fraudulent_Activity: parseInt(formData.Previous_Fraudulent_Activity),
        Is_Weekend: parseInt(formData.Is_Weekend)
      };

      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Analysis failed. Please try again.');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred during analysis');
    } finally {
      setLoading(false);
    }
  };

  const getSuspicionLevel = (score) => {
    if (score < 0.3) return { level: 'Low', color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' };
    if (score < 0.6) return { level: 'Medium', color: '#d97706', bg: '#fffbeb', border: '#fde68a' };
    return { level: 'High', color: '#dc2626', bg: '#fef2f2', border: '#fecaca' };
  };

  const suspicionData = result ? getSuspicionLevel(result.anomaly_score) : null;

  return (
    <div style={styles.container}>
      <style>{cssStyles}</style>
      
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconWrapper}>
            <Shield size={48} color="white" />
          </div>
          <h1 style={styles.title}>Payment Security Scanner</h1>
          <p style={styles.subtitle}>Real-time transaction fraud detection system</p>
        </div>

        {/* Main Card */}
        <div style={styles.card}>
          <form onSubmit={handleSubmit}>
            {/* Transaction Details Section */}
            <div style={styles.section}>
              <h2 style={styles.sectionTitle}>
                <CreditCard size={20} color="#4f46e5" style={styles.sectionIcon} />
                Transaction Details
              </h2>
              <div style={styles.grid}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Transaction Amount ($)</label>
                  <input
                    type="number"
                    name="Transaction_Amount"
                    value={formData.Transaction_Amount}
                    onChange={handleChange}
                    step="0.01"
                    required
                    style={styles.input}
                    placeholder="0.00"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Transaction Type</label>
                  <select
                    name="Transaction_Type"
                    value={formData.Transaction_Type}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="purchase">Purchase</option>
                    <option value="withdrawal">Withdrawal</option>
                    <option value="transfer">Transfer</option>
                    <option value="payment">Payment</option>
                  </select>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Account Balance ($)</label>
                  <input
                    type="number"
                    name="Account_Balance"
                    value={formData.Account_Balance}
                    onChange={handleChange}
                    step="0.01"
                    required
                    style={styles.input}
                    placeholder="0.00"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Merchant Category</label>
                  <select
                    name="Merchant_Category"
                    value={formData.Merchant_Category}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="electronics">Electronics</option>
                    <option value="groceries">Groceries</option>
                    <option value="fashion">Fashion</option>
                    <option value="travel">Travel</option>
                    <option value="others">Others</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Device & Location Section */}
            <div style={styles.section}>
              <h3 style={styles.subsectionTitle}>Device & Location</h3>
              <div style={styles.grid3}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Device Type</label>
                  <select
                    name="Device_Type"
                    value={formData.Device_Type}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="mobile">Mobile</option>
                    <option value="desktop">Desktop</option>
                    <option value="tablet">Tablet</option>
                  </select>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Location</label>
                  <input
                    type="text"
                    name="Location"
                    value={formData.Location}
                    onChange={handleChange}
                    required
                    style={styles.input}
                    placeholder="City"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Distance from Usual (km)</label>
                  <input
                    type="number"
                    name="Transaction_Distance"
                    value={formData.Transaction_Distance}
                    onChange={handleChange}
                    step="0.1"
                    required
                    style={styles.input}
                    placeholder="0.0"
                  />
                </div>
              </div>
            </div>

            {/* Card Information */}
            <div style={styles.section}>
              <h3 style={styles.subsectionTitle}>Card Information</h3>
              <div style={styles.grid3}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Card Type</label>
                  <select
                    name="Card_Type"
                    value={formData.Card_Type}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="debit">Debit</option>
                    <option value="credit">Credit</option>
                    <option value="prepaid">Prepaid</option>
                  </select>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Card Age (months)</label>
                  <input
                    type="number"
                    name="Card_Age"
                    value={formData.Card_Age}
                    onChange={handleChange}
                    required
                    style={styles.input}
                    placeholder="0"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Authentication Method</label>
                  <select
                    name="Authentication_Method"
                    value={formData.Authentication_Method}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="OTP">OTP</option>
                    <option value="PIN">PIN</option>
                    <option value="biometric">Biometric</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Activity Metrics */}
            <div style={styles.section}>
              <h3 style={styles.subsectionTitle}>Recent Activity</h3>
              <div style={styles.grid3}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Transactions Today</label>
                  <input
                    type="number"
                    name="Daily_Transaction_Count"
                    value={formData.Daily_Transaction_Count}
                    onChange={handleChange}
                    required
                    style={styles.input}
                    placeholder="0"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>7-Day Avg Amount ($)</label>
                  <input
                    type="number"
                    name="Avg_Transaction_Amount_7d"
                    value={formData.Avg_Transaction_Amount_7d}
                    onChange={handleChange}
                    step="0.01"
                    required
                    style={styles.input}
                    placeholder="0.00"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Failed Transactions (7d)</label>
                  <input
                    type="number"
                    name="Failed_Transaction_Count_7d"
                    value={formData.Failed_Transaction_Count_7d}
                    onChange={handleChange}
                    required
                    style={styles.input}
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            {/* Risk Indicators */}
            <div style={styles.section}>
              <h3 style={styles.subsectionTitle}>Risk Indicators</h3>
              <div style={styles.grid}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Suspicious IP Address</label>
                  <select
                    name="IP_Address_Flag"
                    value={formData.IP_Address_Flag}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value={0}>No</option>
                    <option value={1}>Yes</option>
                  </select>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Previous Fraud History</label>
                  <select
                    name="Previous_Fraudulent_Activity"
                    value={formData.Previous_Fraudulent_Activity}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value={0}>No</option>
                    <option value={1}>Yes</option>
                  </select>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>System Risk Score (0-1)</label>
                  <input
                    type="number"
                    name="Risk_Score"
                    value={formData.Risk_Score}
                    onChange={handleChange}
                    step="0.01"
                    min="0"
                    max="1"
                    required
                    style={styles.input}
                    placeholder="0.00"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Weekend Transaction</label>
                  <select
                    name="Is_Weekend"
                    value={formData.Is_Weekend}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value={0}>No</option>
                    <option value={1}>Yes</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.button,
                ...(loading ? styles.buttonDisabled : {})
              }}
              className="submit-button"
            >
              {loading ? (
                <>
                  <Loader2 size={20} style={styles.buttonIcon} className="spinner" />
                  Analyzing Transaction...
                </>
              ) : (
                <>
                  <Shield size={20} style={styles.buttonIcon} />
                  Analyze Transaction
                </>
              )}
            </button>
          </form>

          {/* Error Display */}
          {error && (
            <div style={styles.errorBox}>
              <XCircle size={20} color="#dc2626" style={styles.errorIcon} />
              <div>
                <h4 style={styles.errorTitle}>Analysis Error</h4>
                <p style={styles.errorMessage}>{error}</p>
              </div>
            </div>
          )}

          {/* Results Display */}
          {result && (
            <div style={styles.resultsContainer}>
              <div style={styles.resultsHeader}>
                <h3 style={styles.resultsTitle}>Analysis Results</h3>
                
                {/* Fraud Status */}
                <div style={{
                  ...styles.statusBox,
                  backgroundColor: result.predicted_label === 0 ? '#ecfdf5' : '#fef2f2',
                  borderColor: result.predicted_label === 0 ? '#a7f3d0' : '#fecaca'
                }}>
                  <div style={styles.statusContent}>
                    {result.predicted_label === 0 ? (
                      <CheckCircle size={32} color="#059669" />
                    ) : (
                      <AlertCircle size={32} color="#dc2626" />
                    )}
                    <div>
                      <h4 style={styles.statusTitle}>
                        {result.predicted_label === 0 ? 'Transaction Approved' : 'Transaction Flagged'}
                      </h4>
                      <p style={{
                        ...styles.statusDescription,
                        color: result.predicted_label === 0 ? '#047857' : '#b91c1c'
                      }}>
                        {result.predicted_label === 0 
                          ? 'This transaction appears legitimate' 
                          : 'This transaction requires additional verification'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Suspicion Score */}
                <div style={{
                  ...styles.scoreBox,
                  backgroundColor: suspicionData.bg,
                  borderColor: suspicionData.border
                }}>
                  <div style={styles.scoreHeader}>
                    <div>
                      <h4 style={styles.scoreLabel}>Suspicion Level</h4>
                      <p style={{ ...styles.scoreLevel, color: suspicionData.color }}>
                        {suspicionData.level}
                      </p>
                    </div>
                    <div style={styles.scoreRight}>
                      <p style={styles.scoreValueLabel}>Score</p>
                      <p style={{ ...styles.scoreValue, color: suspicionData.color }}>
                        {(result.anomaly_score * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div style={styles.progressBarBg}>
                    <div 
                      style={{
                        ...styles.progressBarFill,
                        width: `${result.anomaly_score * 100}%`,
                        backgroundColor: result.anomaly_score < 0.3 ? '#10b981' :
                                       result.anomaly_score < 0.6 ? '#f59e0b' : '#ef4444'
                      }}
                    />
                  </div>
                  
                  <p style={styles.scoreDescription}>
                    {result.anomaly_score < 0.3 && 'Transaction patterns match normal behavior'}
                    {result.anomaly_score >= 0.3 && result.anomaly_score < 0.6 && 'Some unusual patterns detected - monitoring recommended'}
                    {result.anomaly_score >= 0.6 && 'Multiple risk factors identified - additional verification required'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div style={styles.footer}>
          <p>Powered by advanced machine learning algorithms</p>
          <p style={styles.footerSubtext}>All transactions are analyzed in real-time for your security</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 50%, #f3e8ff 100%)',
    padding: '2rem 1rem',
  },
  wrapper: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  iconWrapper: {
    display: 'inline-flex',
    backgroundColor: '#4f46e5',
    padding: '1rem',
    borderRadius: '50%',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#111827',
    margin: '0 0 0.5rem 0',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#6b7280',
    margin: 0,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '1rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    padding: '2rem',
    marginBottom: '1.5rem',
  },
  section: {
    marginBottom: '2rem',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  sectionIcon: {
    display: 'inline-block',
  },
  subsectionTitle: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '0.75rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem',
  },
  grid3: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '0.25rem',
  },
  input: {
    padding: '0.625rem 1rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    transition: 'all 0.2s',
    outline: 'none',
  },
  button: {
    width: '100%',
    backgroundColor: '#4f46e5',
    color: 'white',
    fontWeight: '600',
    padding: '0.875rem 1.5rem',
    borderRadius: '0.5rem',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: 'background-color 0.2s',
  },
  buttonDisabled: {
    backgroundColor: '#9ca3af',
    cursor: 'not-allowed',
  },
  buttonIcon: {
    display: 'inline-block',
  },
  errorBox: {
    marginTop: '1.5rem',
    padding: '1rem',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '0.5rem',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
  },
  errorIcon: {
    flexShrink: 0,
    marginTop: '0.125rem',
  },
  errorTitle: {
    fontWeight: '600',
    color: '#7f1d1d',
    margin: '0 0 0.25rem 0',
  },
  errorMessage: {
    fontSize: '0.875rem',
    color: '#991b1b',
    margin: 0,
  },
  resultsContainer: {
    marginTop: '1.5rem',
  },
  resultsHeader: {
    borderTop: '1px solid #e5e7eb',
    paddingTop: '1.5rem',
  },
  resultsTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '1rem',
  },
  statusBox: {
    padding: '1.5rem',
    borderRadius: '0.75rem',
    border: '2px solid',
    marginBottom: '1rem',
  },
  statusContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  statusTitle: {
    fontSize: '1.125rem',
    fontWeight: 'bold',
    margin: '0 0 0.25rem 0',
  },
  statusDescription: {
    fontSize: '0.875rem',
    margin: 0,
  },
  scoreBox: {
    padding: '1.5rem',
    borderRadius: '0.75rem',
    border: '2px solid',
  },
  scoreHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '0.75rem',
  },
  scoreLabel: {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: '#374151',
    margin: '0 0 0.25rem 0',
  },
  scoreLevel: {
    fontSize: '2rem',
    fontWeight: 'bold',
    margin: 0,
  },
  scoreRight: {
    textAlign: 'right',
  },
  scoreValueLabel: {
    fontSize: '0.875rem',
    color: '#6b7280',
    margin: '0 0 0.25rem 0',
  },
  scoreValue: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    margin: 0,
  },
  progressBarBg: {
    width: '100%',
    backgroundColor: '#e5e7eb',
    borderRadius: '9999px',
    height: '0.75rem',
    overflow: 'hidden',
    marginBottom: '0.75rem',
  },
  progressBarFill: {
    height: '100%',
    transition: 'width 0.5s ease',
    borderRadius: '9999px',
  },
  scoreDescription: {
    fontSize: '0.75rem',
    color: '#6b7280',
    margin: 0,
  },
  footer: {
    textAlign: 'center',
    fontSize: '0.875rem',
    color: '#6b7280',
  },
  footerSubtext: {
    marginTop: '0.25rem',
  },
};

const cssStyles = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .spinner {
    animation: spin 1s linear infinite;
  }

  .submit-button:hover:not(:disabled) {
    background-color: #4338ca;
  }

  input:focus,
  select:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
  }

  @media (max-width: 768px) {
    .container {
      padding: 1rem;
    }
  }
`;
