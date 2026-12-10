import { useState } from 'react';
import { useToastHelpers } from '../../components/ui';
import { Button, Input, Card, LoadingOverlay } from '../../components/ui';
import styles from './OwnerPortal.module.css';
import '../../styles/motion.css';

export function OwnerPortal() {
  const { success, error } = useToastHelpers();
  const [step, setStep] = useState<'claim' | 'verify' | 'dashboard'>('claim');
  const [vin, setVin] = useState('');
  const [omangNumber, setOmangNumber] = useState('');
  const [blueBookNumber, setBlueBookNumber] = useState('');
  const [documents, setDocuments] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClaimSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vin || !omangNumber) {
      error('Missing information', 'Please provide VIN and Omang number');
      return;
    }
    setIsSubmitting(true);
    try {
      // TODO: Call API to claim vehicle
      await new Promise(r => setTimeout(r, 1500));
      success('Claim submitted', 'Your vehicle claim is under review. You\'ll be notified once verified.');
      setStep('verify');
    } catch {
      error('Submission failed', 'Please try again');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setDocuments(prev => [...prev, ...files].slice(0, 5));
  };

  const handleRemoveDocument = (index: number) => {
    setDocuments(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>My Vehicles</h1>
        <p>Prove your car's history. Sell for more.</p>
      </div>

      <div className={styles.content}>
        {step === 'claim' && (
          <LoadingOverlay isLoading={isSubmitting}>
            <Card className={styles.claimCard} padding="lg">
              <h2 className={styles.claimTitle}>Claim Your Vehicle</h2>
              <p className={styles.claimSubtitle}>
                Upload your Omang and Blue Book to verify ownership. Add service records to build trust.
              </p>

              <form onSubmit={handleClaimSubmit} className={styles.form}>
                <div className={styles.fieldGroup}>
                  <Input
                    label="VIN"
                    placeholder="WBAXXXXXXXXXXXXXX"
                    value={vin}
                    onChange={e => setVin(e.target.value.toUpperCase().replace(/\s+/g, ''))}
                    required
                    hint="17-character Vehicle Identification Number"
                  />
                  <Input
                    label="Omang Number"
                    placeholder="123456789"
                    value={omangNumber}
                    onChange={e => setOmangNumber(e.target.value.replace(/\D/g, ''))}
                    required
                    hint="Your Botswana ID number (will be securely hashed)"
                  />
                  <Input
                    label="Blue Book Number (Optional)"
                    placeholder="BB123456"
                    value={blueBookNumber}
                    onChange={e => setBlueBookNumber(e.target.value.toUpperCase())}
                  />
                </div>

                <div className={styles.fileUpload}>
                  <label className={styles.fileLabel}>
                    <span>Upload Documents</span>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      multiple
                      onChange={handleFileChange}
                      className={styles.fileInput}
                      aria-label="Upload Omang, Blue Book, or service records"
                    />
                  </label>
                  {documents.length > 0 && (
                    <div className={styles.fileList}>
                      {documents.map((file, i) => (
                        <div key={i} className={styles.fileItem}>
                          <span>{file.name} ({(file.size / 1024).toFixed(1)} KB)</span>
                          <button type="button" onClick={() => handleRemoveDocument(i)} aria-label="Remove">
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button type="submit" size="lg" fullWidth loading={isSubmitting}>
                  Submit Claim
                </Button>
              </form>
            </Card>
          </LoadingOverlay>
        )}

        {step === 'verify' && (
          <Card className={styles.verifyCard} padding="lg">
            <div className={styles.verifyIcon} aria-hidden="true">✓</div>
            <h2>Claim Submitted</h2>
            <p>Your claim for <strong>{vin}</strong> is under review.</p>
            <p className={styles.verifyNote}>
              Once verified, you'll receive a verified link to share with buyers:
              <code className={styles.verifiedLink}>autoarchives.co.bw/car/{vin}</code>
            </p>
            <div className={styles.verifyActions}>
              <Button variant="secondary" onClick={() => { setStep('claim'); setVin(''); setOmangNumber(''); }}>
                Claim Another Vehicle
              </Button>
              <Button onClick={() => setStep('dashboard')}>
                Go to Dashboard
              </Button>
            </div>
          </Card>
        )}

        {step === 'dashboard' && (
          <div className={styles.dashboard}>
            <Card padding="lg">
              <h3>Your Vehicles</h3>
              <p className={styles.emptyState}>No vehicles claimed yet.</p>
              <Button onClick={() => setStep('claim')}>Claim Your First Vehicle</Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}