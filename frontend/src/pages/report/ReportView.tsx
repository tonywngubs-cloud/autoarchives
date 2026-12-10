import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Card, Badge, LoadingOverlay } from '../../components/ui';
import { Verdict } from '@autoarchives/shared';
import styles from './ReportView.module.css';
import '../../styles/motion.css';

const MOCK_REPORT = {
  id: 'report-1',
  vin: 'WBAXXXXXXXXXXXXXX',
  verdict: 'VERIFIED' as Verdict,
  summary: {
    vehicle: {
      id: 'veh-1',
      vin: 'WBAXXXXXXXXXXXXXX',
      make: 'BMW',
      model: '3 Series',
      year: 2019,
      trim: '320i M Sport',
      engine: '2.0L Turbo',
      color: 'Alpine White',
      bodyType: 'Sedan',
      firstRegistrationDate: '2019-03-15',
      firstRegistrationCountry: 'BW',
      importHistory: [],
      status: 'ACTIVE',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
    },
    eventCount: 8,
    ownershipCount: 2,
    lastMileage: 92450,
    lastServiceDate: '2024-01-10',
    accidentCount: 1,
    claimCount: 1,
    theftFlagged: false,
    importCount: 0,
    flags: [
      { type: 'DATA_GAP', severity: 'INFO', message: 'No records 2019-2021 (likely imported)' },
    ],
    appraisal: {
      valueRange: { min: 2850000, max: 3150000, currency: 'BWP' },
      confidence: 0.82,
      drivers: [
        { factor: 'verified_dealer_service', impactThebe: 80000, direction: 'POSITIVE', description: 'Full dealer service history' },
        { factor: 'minor_accident_repaired', impactThebe: -50000, direction: 'NEGATIVE', description: 'Rear bumper repair 2022' },
        { factor: 'single_owner', impactThebe: 40000, direction: 'POSITIVE', description: 'Only 2 owners since new' },
      ],
      blindSpots: ['no_record_2019_2021_likely_imported'],
      narrative: 'This 2019 BMW 320i M Sport shows a clean, consistent history. Two owners since new with full dealer service records. One minor rear bumper repair in 2022 (dealer-repaired). Mileage progression is logical at ~15k km/year. No theft flags, insurance claims, or odometer anomalies detected. Fair market value: P28,500–P31,500. Confidence: 82% (gap: no records 2019–2021, likely imported). Recommendation: Verify import documents and inspect rear bumper repair quality.',
      modelVersion: 'appraisal-v1.1.0',
    },
  },
  pdfUrl: '/api/reports/report-1/pdf',
  expiresAt: '2024-12-31T23:59:59Z',
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z',
};

const VERDICT_CONFIG = {
  VERIFIED: { label: 'VERIFIED', variant: 'verified' as const, description: 'No risk indicators found in available records.' },
  REVIEW_RECOMMENDED: { label: 'REVIEW RECOMMENDED', variant: 'warning' as const, description: 'Some records need your attention before deciding.' },
  HIGH_RISK: { label: 'HIGH RISK', variant: 'flag' as const, description: 'Significant risk indicators found. Proceed with caution.' },
};

interface TimelineEvent {
  date: string;
  type: string;
  title: string;
  detail: string;
  badge: string;
}

function renderTimeline(events: TimelineEvent[]) {
  return events.map((event, i) => (
    <div key={i} className={`${styles.timelineItem} motion-timeline-item`} style={{ animationDelay: `${i * 80}ms` }}>
      <div className={styles.timelineDot} />
      <div className={styles.timelineContent}>
        <div className={styles.timelineHeader}>
          <time>{event.date}</time>
          <Badge variant={event.badge === 'VERIFIED' ? 'verified' : 'pending'} size="sm">{event.badge}</Badge>
        </div>
        <h3>{event.title}</h3>
        <p>{event.detail}</p>
      </div>
    </div>
  ));
}

export function ReportView() {
  const { reportId } = useParams<{ reportId: string }>();
  const navigate = useNavigate();
  const [report, setReport] = useState<typeof MOCK_REPORT | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    const fetchReport = async () => {
      setIsLoading(true);
      await new Promise(r => setTimeout(r, 800));
      if (reportId === MOCK_REPORT.id || reportId === MOCK_REPORT.vin) {
        setReport(MOCK_REPORT);
      } else {
        setReport(null);
      }
      setIsLoading(false);
    };
    fetchReport();
  }, [reportId]);

  if (isLoading) {
    return (
      <LoadingOverlay isLoading={true}>
        <div className={styles.skeletonSection}>
          <div className="skeleton" style={{ height: '80px', width: '40%' }} />
          <div className="skeleton" style={{ height: '24px', width: '60%' }} />
          <div className="skeleton" style={{ height: '200px', width: '100%' }} />
          <div className="skeleton" style={{ height: '200px', width: '100%' }} />
          <div className="skeleton" style={{ height: '300px', width: '100%' }} />
        </div>
      </LoadingOverlay>
    );
  }

  if (!report) {
    return (
      <div className={styles.notFound}>
        <Card padding="lg" className={styles.notFoundCard}>
          <h2>Report Not Found</h2>
          <p>No report found for this ID. The report may have expired or the ID may be incorrect.</p>
          <Button onClick={() => navigate('/')}>Start New Check</Button>
        </Card>
      </div>
    );
  }

  const verdictConfig = VERDICT_CONFIG[report.verdict];

  return (
    <LoadingOverlay isLoading={false}>
      <div className={styles.page}>
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.verdictBadge}>
              <Badge variant={verdictConfig.variant} size="md">{verdictConfig.label}</Badge>
            </div>
            <div className={styles.vehicleInfo}>
              <h1>{report.summary.vehicle.make} {report.summary.vehicle.model} {report.summary.vehicle.year}</h1>
              <p className={styles.vin}><code>{report.vin}</code></p>
            </div>
          </div>
          <p className={styles.verdictDescription}>{verdictConfig.description}</p>
        </header>

        <main className={styles.main}>
          <section className={styles.section} aria-labelledby="overview">
            <Card padding="lg">
              <h2 id="overview" className={styles.sectionTitle}>Overview</h2>
              <div className={styles.overviewGrid}>
                <div className={styles.stat}>
                  <span className={styles.statValue}>{report.summary.ownershipCount}</span>
                  <span className={styles.statLabel}>Owners</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statValue}>{report.summary.eventCount}</span>
                  <span className={styles.statLabel}>Total Events</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statValue}>{report.summary.lastMileage?.toLocaleString() || '—'} km</span>
                  <span className={styles.statLabel}>Last Mileage</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statValue}>{report.summary.accidentCount + report.summary.claimCount}</span>
                  <span className={styles.statLabel}>Accidents/Claims</span>
                </div>
              </div>
            </Card>
          </section>

          {report.summary.appraisal && (
            <section className={styles.section} aria-labelledby="appraisal">
              <Card padding="lg">
                <h2 id="appraisal" className={styles.sectionTitle}>AI Appraisal</h2>
                <div className={styles.appraisal}>
                  <div className={styles.valueRange}>
                    <span className={styles.valueLabel}>Estimated Value</span>
                    <span className={styles.valueAmount}>
                      P{report.summary.appraisal.valueRange.min.toLocaleString()} – P{report.summary.appraisal.valueRange.max.toLocaleString()}
                    </span>
                    <span className={styles.confidence}>Confidence: {Math.round(report.summary.appraisal.confidence * 100)}%</span>
                  </div>
                  <p className={styles.narrative}>{report.summary.appraisal.narrative}</p>
                  <div className={styles.drivers}>
                    <h3>Value Drivers</h3>
                    <ul>
                      {report.summary.appraisal.drivers.map((d, i) => (
                        <li key={i} className={`${styles.driver} ${d.direction.toLowerCase()}`}>
                          <span className={styles.driverFactor}>{d.factor}</span>
                          <span className={styles.driverImpact}>
                            {d.direction === 'POSITIVE' ? '+' : ''}P{d.impactThebe.toLocaleString()}
                          </span>
                          <span className={styles.driverDesc}>{d.description}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {report.summary.appraisal.blindSpots.length > 0 && (
                    <div className={styles.blindSpots}>
                      <h3>Blind Spots</h3>
                      <ul>
                        {report.summary.appraisal.blindSpots.map((b, i) => (
                          <li key={i}><Badge variant="info" size="sm">{b}</Badge></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </Card>
            </section>
          )}

          <section className={styles.section} aria-labelledby="timeline">
            <Card padding="lg">
              <div className={styles.sectionHeader}>
                <h2 id="timeline" className={styles.sectionTitle}>Event Timeline</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowDetail(!showDetail)}>
                  {showDetail ? 'Show Summary' : 'Show All Events'}
                </Button>
              </div>
              <div className={styles.timeline}>
                {renderTimeline(
                  showDetail ? [
                    { date: '2024-01-10', type: 'SERVICE', title: 'Major Service', detail: 'Timing belt, brakes, oil — 92,450 km', badge: 'VERIFIED' },
                    { date: '2023-06-15', type: 'SERVICE', title: 'Interim Service', detail: 'Oil, filters — 78,200 km', badge: 'VERIFIED' },
                    { date: '2022-11-20', type: 'ACCIDENT', title: 'Rear Collision', detail: 'Bumper replaced at dealer — P45,000', badge: 'VERIFIED' },
                    { date: '2022-06-10', type: 'SERVICE', title: 'Major Service', detail: '65,000 km', badge: 'VERIFIED' },
                    { date: '2021-12-05', type: 'TRANSFER', title: 'Ownership Transfer', detail: 'Dealer to private — P280,000', badge: 'UNVERIFIED' },
                    { date: '2019-03-15', type: 'IMPORT', title: 'Imported to Botswana', detail: 'From South Africa — Customs cleared', badge: 'VERIFIED' },
                  ] : [
                    { date: '2024-01-10', type: 'SERVICE', title: 'Major Service', detail: '92,450 km', badge: 'VERIFIED' },
                    { date: '2022-11-20', type: 'ACCIDENT', title: 'Rear Collision', detail: 'Bumper repair', badge: 'VERIFIED' },
                    { date: '2019-03-15', type: 'IMPORT', title: 'Imported to Botswana', detail: 'From South Africa', badge: 'VERIFIED' },
                  ])
                }
              </div>
            </Card>
          </section>

          {report.summary.flags.length > 0 && (
            <section className={styles.section} aria-labelledby="flags">
              <Card padding="lg">
                <h2 id="flags" className={styles.sectionTitle}>Flags & Notes</h2>
                <ul className={styles.flagsList}>
                  {report.summary.flags.map((flag, i) => (
                    <li key={i} className={`${styles.flag} ${flag.severity.toLowerCase()}`}>
                      <Badge variant={flag.severity === 'CRITICAL' ? 'flag' : flag.severity === 'WARNING' ? 'warning' : 'info'} size="sm">
                        {flag.type}
                      </Badge>
                      <p>{flag.message}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          )}

          <section className={styles.section} aria-labelledby="actions">
            <Card padding="lg">
              <h2 id="actions" className={styles.sectionTitle}>Actions</h2>
              <div className={styles.actions}>
                <Button size="lg" onClick={() => window.open(report.pdfUrl, '_blank')}>
                  Download PDF
                </Button>
                <Button size="lg" variant="outline" onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: `AutoArchives Report: ${report.vin}`, url: window.location.href });
                  }
                }}>
                  Share via WhatsApp
                </Button>
              </div>
            </Card>
          </section>
        </main>

        <footer className={styles.footer}>
          <p>Report generated {new Date(report.createdAt).toLocaleDateString('en-BW', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p className={styles.disclaimer}>
            This report is based on available records in the AutoArchives ledger and partner network.
            It is not a legal determination. Always inspect the vehicle physically before purchase.
          </p>
        </footer>
      </div>
    </LoadingOverlay>
  );
}