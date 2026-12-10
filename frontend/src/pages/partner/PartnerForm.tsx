import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useToastHelpers } from '../../components/ui';
import { Button, Input, Textarea, Card, Badge, LoadingOverlay } from '../../components/ui';
import { SadcCountry } from '@autoarchives/shared';
import styles from './PartnerForm.module.css';
import '../../styles/motion.css';

type PartnerType = 'insurer' | 'garage' | 'dealership';
type EventFormType = 'CLAIM' | 'SERVICE' | 'ACCIDENT' | 'INSPECTION' | 'TRANSFER';

const EVENT_TYPE_MAP: Record<PartnerType, EventFormType[]> = {
  insurer: ['CLAIM'],
  garage: ['SERVICE', 'INSPECTION'],
  dealership: ['TRANSFER', 'SERVICE'],
};

const EVENT_LABELS: Record<EventFormType, string> = {
  CLAIM: 'Insurance Claim',
  SERVICE: 'Service Record',
  ACCIDENT: 'Accident Report',
  INSPECTION: 'Inspection',
  TRANSFER: 'Ownership Transfer',
};

const SADC_COUNTRIES: SadcCountry[] = ['BW', 'ZA', 'NA', 'ZM', 'ZW', 'MZ', 'MW', 'LS', 'SZ', 'MU', 'SC', 'KM', 'AO', 'CD', 'TZ'];

export function PartnerForm() {
  const { type, secretCode } = useParams<{ type: PartnerType; secretCode?: string }>();
  const { success, error } = useToastHelpers();
  const [eventType, setEventType] = useState<EventFormType>(
    (type && EVENT_TYPE_MAP[type as PartnerType])
      ? EVENT_TYPE_MAP[type as PartnerType][0]
      : 'SERVICE'
  );
  const [vin, setVin] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [authCode, setAuthCode] = useState(secretCode || '');

  // Form fields by event type
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    mileage: '',
    description: '',
    damageAmount: '',
    photos: [] as File[],
    documents: [] as File[],
    country: 'BW' as SadcCountry,
    // Claim specific
    claimNumber: '',
    claimStatus: 'SUBMITTED',
    // Transfer specific
    salePrice: '',
    fromOwnerId: '',
    toOwnerId: '',
    // Inspection specific
    result: 'PASS',
    inspectorId: '',
    inspectionCenter: '',
  });

  useEffect(() => {
    if (secretCode) {
      setAuthCode(secretCode);
      handleAuth();
    }
  }, [secretCode]);

  const handleAuth = async () => {
    if (!authCode || authCode.length < 8) return;
    try {
      // TODO: Validate secret code with API
      await new Promise(r => setTimeout(r, 500));
      setAuthenticated(true);
      success('Authenticated', `Welcome, ${type} partner`);
    } catch {
      error('Invalid code', 'Please check your secret code');
    }
  };

  const isLoading = isSubmitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vin) {
      error('VIN required', 'Please enter a valid VIN');
      return;
    }
    setIsSubmitting(true);
    try {
      // TODO: Submit event to API
      await new Promise(r => setTimeout(r, 1500));
      success('Event logged', `${EVENT_LABELS[eventType]} recorded for ${vin}`);
      setFormData({
        ...formData,
        date: new Date().toISOString().split('T')[0],
        mileage: '',
        description: '',
        damageAmount: '',
        photos: [],
        documents: [],
        claimNumber: '',
        salePrice: '',
      });
    } catch {
      error('Submission failed', 'Please try again');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (field: 'photos' | 'documents', e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({ ...prev, [field]: [...prev[field], ...files].slice(0, 10) }));
  };

  const handleRemoveFile = (field: 'photos' | 'documents', index: number) => {
    setFormData(prev => ({ ...prev, [field]: prev[field].filter((_, i) => i !== index) }));
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!authenticated) {
    return (
      <div className={styles.authPage}>
        <Card className={styles.authCard} padding="lg">
          <div className={styles.partnerBadge}>
            <Badge variant="info">{type?.toUpperCase()}</Badge>
          </div>
          <h2>Partner Access</h2>
          <p>Enter your secret code to log events</p>
          <Input
            label="Secret Code"
            type="password"
            placeholder="••••••••"
            value={authCode}
            onChange={e => setAuthCode(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAuth()}
          />
          <Button size="lg" fullWidth onClick={handleAuth} loading={!!authCode && authCode.length >= 8}>
            Access Form
          </Button>
          <p className={styles.authHint}>
            Don't have a code? Contact AutoArchives admin to register as a partner.
          </p>
        </Card>
      </div>
    );
  }

  const options = type ? EVENT_TYPE_MAP[type] : [];

  return (
    <div className={styles.page}>
      <LoadingOverlay isLoading={isLoading}>
        <div className={styles.header}>
          <div className={styles.partnerInfo}>
            <Badge variant="info" dot>{type?.toUpperCase()}</Badge>
            <h1>Log {EVENT_LABELS[eventType]}</h1>
          </div>
          <select
            className={styles.eventSelector}
            value={eventType}
            onChange={e => setEventType(e.target.value as EventFormType)}
            aria-label="Event type"
          >
            {options.map((t: EventFormType) => (
              <option key={t} value={t}>{EVENT_LABELS[t]}</option>
            ))}
          </select>
        </div>

        <Card className={styles.formCard} padding="lg">
        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="VIN"
            placeholder="WBAXXXXXXXXXXXXXX"
            value={vin}
            onChange={e => setVin(e.target.value.toUpperCase().replace(/\s+/g, ''))}
            required
            hint="17-character Vehicle Identification Number"
          />

          <Input
            label="Date"
            type="date"
            value={formData.date}
            onChange={e => updateField('date', e.target.value)}
            required
          />

          {['SERVICE', 'INSPECTION', 'TRANSFER'].includes(eventType) && (
            <Input
              label="Mileage"
              type="number"
              placeholder="87450"
              value={formData.mileage}
              onChange={e => updateField('mileage', e.target.value)}
              required={eventType !== 'TRANSFER'}
            />
          )}

          <Textarea
            label="Description"
            placeholder="Describe the work done, damage, or transfer details..."
            value={formData.description}
            onChange={e => updateField('description', e.target.value)}
            required
            rows={3}
          />

          {eventType === 'CLAIM' && (
            <>
              <Input
                label="Claim Number"
                placeholder="CLM-2024-001234"
                value={formData.claimNumber}
                onChange={e => updateField('claimNumber', e.target.value)}
                required
              />
              <Input
                label="Damage Amount (BWP)"
                type="number"
                placeholder="45000"
                value={formData.damageAmount}
                onChange={e => updateField('damageAmount', e.target.value)}
                required
              />
              <select
                className={styles.select}
                value={formData.claimStatus}
                onChange={e => updateField('claimStatus', e.target.value)}
              >
                <option value="SUBMITTED">Submitted</option>
                <option value="ASSESSED">Assessed</option>
                <option value="PAID">Paid</option>
                <option value="DENIED">Denied</option>
              </select>
            </>
          )}

          {eventType === 'TRANSFER' && (
            <>
              <Input
                label="Sale Price (BWP)"
                type="number"
                placeholder="150000"
                value={formData.salePrice}
                onChange={e => updateField('salePrice', e.target.value)}
              />
              <Input
                label="From Owner ID (Optional)"
                placeholder="owner-uuid"
                value={formData.fromOwnerId}
                onChange={e => updateField('fromOwnerId', e.target.value)}
              />
              <Input
                label="To Owner ID (Optional)"
                placeholder="owner-uuid"
                value={formData.toOwnerId}
                onChange={e => updateField('toOwnerId', e.target.value)}
              />
            </>
          )}

          {eventType === 'INSPECTION' && (
            <>
              <select
                className={styles.select}
                value={formData.result}
                onChange={e => updateField('result', e.target.value)}
              >
                <option value="PASS">Pass</option>
                <option value="FAIL">Fail</option>
                <option value="CONDITIONAL">Conditional</option>
              </select>
              <Input
                label="Inspector ID (Optional)"
                placeholder="inspector-uuid"
                value={formData.inspectorId}
                onChange={e => updateField('inspectorId', e.target.value)}
              />
              <Input
                label="Inspection Center (Optional)"
                placeholder="Gaborone Vehicle Testing"
                value={formData.inspectionCenter}
                onChange={e => updateField('inspectionCenter', e.target.value)}
              />
            </>
          )}

          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="country-select">Country</label>
            <select
              id="country-select"
              className={styles.select}
              value={formData.country}
              onChange={e => updateField('country', e.target.value as SadcCountry)}
            >
              {SADC_COUNTRIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className={styles.fileSection}>
            <label className={styles.fileLabel}>
              <span>Photos (max 10)</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={e => handleFileChange('photos', e)}
                className={styles.fileInput}
              />
            </label>
            {formData.photos.length > 0 && (
              <div className={styles.fileList}>
                {formData.photos.map((file, i) => (
                  <div key={i} className={styles.fileItem}>
                    <span>{file.name}</span>
                    <button type="button" onClick={() => handleRemoveFile('photos', i)} aria-label="Remove">×</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={styles.fileSection}>
            <label className={styles.fileLabel}>
              <span>Documents (max 10)</span>
              <input
                type="file"
                accept="image/*,application/pdf"
                multiple
                onChange={e => handleFileChange('documents', e)}
                className={styles.fileInput}
              />
            </label>
            {formData.documents.length > 0 && (
              <div className={styles.fileList}>
                {formData.documents.map((file, i) => (
                  <div key={i} className={styles.fileItem}>
                    <span>{file.name}</span>
                    <button type="button" onClick={() => handleRemoveFile('documents', i)} aria-label="Remove">×</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button type="submit" size="lg" fullWidth loading={isSubmitting}>
            Log {EVENT_LABELS[eventType]}
          </Button>
        </form>
      </Card>

      <div className={styles.quickCheck}>
        <Card padding="md">
          <h3>Quick Mileage Check</h3>
          <p>Enter a VIN to see if the mileage makes sense before ordering parts.</p>
          <div className={styles.quickCheckForm}>
            <Input
              placeholder="VIN"
              value={vin}
              onChange={e => setVin(e.target.value.toUpperCase().replace(/\s+/g, ''))}
              aria-label="VIN for quick check"
            />
            <Button variant="outline" size="sm">Check</Button>
          </div>
        </Card>
      </div>
      </LoadingOverlay>
    </div>
  );
}