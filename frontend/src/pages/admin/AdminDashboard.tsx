import { useState } from 'react';
import { useToastHelpers } from '../../components/ui';
import { Button, Card, Badge, LoadingOverlay } from '../../components/ui';
import { VerificationStatus } from '@autoarchives/shared';
import styles from './AdminDashboard.module.css';
import '../../styles/motion.css';

const MOCK_CONFLICTS = [
  { id: '1', vin: 'WBAXXXXXXXXXXXXXX', type: 'CONFLICT', owner: 'No accident', insurer: 'Paid claim 2024-03', severity: 'HIGH' },
  { id: '2', vin: 'VF1XXXXXXXXXXXXXX', type: 'MILEAGE_MISMATCH', owner: '87k km', mechanic: '42k km logged', severity: 'CRITICAL' },
  { id: '3', vin: 'JHMXXXXXXXXXXXXXX', type: 'CLAIM_PATTERN', insurer: '3 claims in 14 months', severity: 'HIGH' },
];

const MOCK_PARTNERS = [
  { id: '1', name: 'Botswana Insurance Co', type: 'INSURER', status: 'ACTIVE', code: 'INS-BW-001' },
  { id: '2', name: 'Gaborone Auto Centre', type: 'GARAGE', status: 'ACTIVE', code: 'GAR-BW-001' },
  { id: '3', name: 'Premium Motors', type: 'DEALERSHIP', status: 'SUSPENDED', code: 'DEAL-BW-001' },
];

export function AdminDashboard() {
  const { success, error } = useToastHelpers();
  const [tab, setTab] = useState<'conflicts' | 'partners' | 'audit'>('conflicts');
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = async (eventId: string, verdict: VerificationStatus) => {
    setVerifyingId(eventId);
    setIsLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1000));
      success('Event verified', `Marked as ${verdict}`);
    } catch {
      error('Verification failed', 'Please try again');
    } finally {
      setVerifyingId(null);
      setIsLoading(false);
    }
  };

  const handleBlockPartner = async (_partnerId: string) => {
    setIsLoading(true);
    try {
      await new Promise(r => setTimeout(r, 500));
      success('Partner blocked', 'Partner access revoked');
    } catch {
      error('Failed to block', 'Please try again');
    } finally {
      setIsLoading(false);
    }
  };

  const handleIssueCode = async (partnerType: string) => {
    setIsLoading(true);
    try {
      await new Promise(r => setTimeout(r, 500));
      const newCode = `${partnerType.slice(0, 3).toUpperCase()}-BW-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
      success('Code issued', `New secret code: ${newCode}`);
    } catch {
      error('Failed to issue code', 'Please try again');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Admin Dashboard</h1>
        <p>You are the judge. Review conflicts, verify events, manage partners.</p>
      </div>

      <div className={styles.tabs} role="tablist">
        {[
          { id: 'conflicts', label: 'Conflicts', count: MOCK_CONFLICTS.length },
          { id: 'partners', label: 'Partners', count: MOCK_PARTNERS.length },
          { id: 'audit', label: 'Audit Log', count: 0 },
        ].map(t => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={`${styles.tab} ${tab === t.id ? styles.active : ''}`}
            onClick={() => setTab(t.id as typeof tab)}
          >
            {t.label}
            {t.count > 0 && <span className={styles.badge}>{t.count}</span>}
          </button>
        ))}
      </div>

      <LoadingOverlay isLoading={isLoading} ariaLabel="Updating administrative records...">
        <div className={styles.content}>
        {tab === 'conflicts' && (
          <div className={styles.conflictsList}>
            {MOCK_CONFLICTS.map(conflict => (
              <Card key={conflict.id} className={styles.conflictCard} padding="md">
                <div className={styles.conflictHeader}>
                  <div>
                    <div className={styles.conflictVin}>{conflict.vin}</div>
                    <Badge variant={conflict.severity === 'CRITICAL' ? 'flag' : 'warning'} size="sm">
                      {conflict.type}
                    </Badge>
                  </div>
                  <div className={styles.conflictActions}>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleVerify(conflict.id, 'GOLD_VERIFIED')}
                      disabled={verifyingId === conflict.id}
                      loading={verifyingId === conflict.id}
                    >
                      Verify
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleVerify(conflict.id, 'FAKE')}
                      disabled={verifyingId === conflict.id}
                    >
                      Mark Fake
                    </Button>
                  </div>
                </div>
                <div className={styles.conflictDetails}>
                  <div className={styles.conflictParty}>
                    <span className={styles.partyLabel}>Owner says:</span>
                    <span className={styles.partyValue}>{conflict.owner}</span>
                  </div>
                  <div className={styles.conflictParty}>
                    <span className={styles.partyLabel}>{conflict.type.includes('MILEAGE') ? 'Mechanic' : 'Insurer'} says:</span>
                    <span className={styles.partyValue}>{conflict.insurer || conflict.mechanic}</span>
                  </div>
                </div>
              </Card>
            ))}
            {MOCK_CONFLICTS.length === 0 && (
              <Card padding="lg" className={styles.emptyState}>
                <p>No conflicts detected. All records consistent.</p>
              </Card>
            )}
          </div>
        )}

        {tab === 'partners' && (
          <div className={styles.partnersList}>
            <div className={styles.partnersHeader}>
              <h2>Partner Management</h2>
              <div className={styles.partnerActions}>
                <Button variant="outline" onClick={() => handleIssueCode('INSURER')}>Add Insurer</Button>
                <Button variant="outline" onClick={() => handleIssueCode('GARAGE')}>Add Garage</Button>
                <Button variant="outline" onClick={() => handleIssueCode('DEALERSHIP')}>Add Dealership</Button>
              </div>
            </div>
            <div className={styles.partnersTable}>
              <Card padding="none">
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Secret Code</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_PARTNERS.map(partner => (
                      <tr key={partner.id}>
                        <td>{partner.name}</td>
                        <td><Badge variant="info" size="sm">{partner.type}</Badge></td>
                        <td>
                          <Badge
                            variant={partner.status === 'ACTIVE' ? 'verified' : partner.status === 'SUSPENDED' ? 'warning' : 'flag'}
                            size="sm"
                          >
                            {partner.status}
                          </Badge>
                        </td>
                        <td className={styles.codeCell}><code>{partner.code}</code></td>
                        <td>
                          {partner.status === 'ACTIVE' && (
                            <Button size="sm" variant="ghost" onClick={() => handleBlockPartner(partner.id)}>
                              Block
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          </div>
        )}

        {tab === 'audit' && (
          <Card padding="lg" className={styles.emptyState}>
            <h3>Audit Log</h3>
            <p>Full audit trail coming soon. Every sensitive action is logged with actor, timestamp, and details.</p>
          </Card>
        )}
      </div>
    </LoadingOverlay>
  </div>
);
}