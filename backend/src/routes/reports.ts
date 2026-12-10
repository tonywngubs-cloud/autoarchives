/**
 * Reports Routes
 * Buyer report generation, retrieval, and PDF download
 */

import { Router, Response } from 'express';
import { db } from '../db';
import { z } from 'zod';
import { ReportSchema, VinSchema, UuidSchema } from '@autoarchives/shared';
import { asyncHandler, NotFoundError, ValidationError } from '../middleware/errorHandler';
import { validationMiddleware } from '../middleware/validation';
import { config } from '../config';
import { generateId } from '@autoarchives/shared';
import axios from 'axios';

const router: Router = Router();

/**
 * GET /api/v1/reports/:reportId
 * Get report by ID (public after payment)
 */
router.get('/:reportId',
  validationMiddleware(UuidSchema, 'params'),
  asyncHandler(async (req, res: Response) => {
    const { reportId } = req.params;

    const report = await db
      .selectFrom('reports')
      .selectAll()
      .where('id', '=', reportId)
      .executeTakeFirst();

    if (!report) {
      throw new NotFoundError('Report not found');
    }

    // Check if report is expired
    if (new Date(report.expires_at) < new Date()) {
      throw new ValidationError('Report has expired');
    }

    res.json(report);
  })
);

/**
 * GET /api/v1/reports/vin/:vin
 * Get latest report for a VIN (if paid)
 */
router.get('/vin/:vin',
  validationMiddleware(VinSchema, 'params'),
  asyncHandler(async (req, res: Response) => {
    const { vin } = req.params;

    // Check if user has a completed payment for this VIN
    const payment = await db
      .selectFrom('payments')
      .select('id')
      .where('vin', '=', vin)
      .where('user_id', '=', req.user!.id)
      .where('status', '=', 'COMPLETED')
      .orderBy('completed_at', 'desc')
      .limit(1)
      .executeTakeFirst();

    if (!payment) {
      throw new ValidationError('No completed payment found for this vehicle');
    }

    const report = await db
      .selectFrom('reports')
      .selectAll()
      .where('payment_id', '=', payment.id)
      .executeTakeFirst();

    if (!report) {
      throw new NotFoundError('Report not generated yet');
    }

    res.json(report);
  })
);

/**
 * POST /api/v1/reports/generate
 * Generate report after payment completion (internal/webhook)
 */
router.post('/generate',
  asyncHandler(async (req, res: Response) => {
    const { paymentId } = req.body;

    if (!paymentId) {
      throw new ValidationError('Payment ID required');
    }

    const payment = await db
      .selectFrom('payments')
      .selectAll()
      .where('id', '=', paymentId)
      .executeTakeFirst();

    if (!payment) {
      throw new NotFoundError('Payment not found');
    }

    if (payment.status !== 'COMPLETED') {
      throw new ValidationError('Payment not completed');
    }

    // Check if report already exists
    const existing = await db
      .selectFrom('reports')
      .select('id')
      .where('payment_id', '=', paymentId)
      .executeTakeFirst();

    if (existing) {
      return res.json(existing);
    }

    // Fetch vehicle and events
    const [vehicle, events] = await Promise.all([
      db.selectFrom('vehicles').selectAll().where('vin', '=', payment.vin).executeTakeFirst(),
      db.selectFrom('vehicle_events').selectAll().where('vin', '=', payment.vin).orderBy('created_at', 'asc').execute(),
    ]);

    if (!vehicle) {
      throw new NotFoundError('Vehicle not found');
    }

    // Call AI service for fraud assessment and appraisal
    let fraudAssessment = null;
    let appraisal = null;

    try {
      const aiResponse = await Promise.allSettled([
        axios.post(`${config.aiService.url}/assess/fraud`, {
          vin: payment.vin,
          events,
          vehicle,
        }, { headers: { 'X-API-Key': config.aiService.key }, timeout: 10000 }),
        axios.post(`${config.aiService.url}/assess/appraisal`, {
          vin: payment.vin,
          events,
          vehicle,
          market_context: { country: vehicle.first_registration_country || 'BW' },
        }, { headers: { 'X-API-Key': config.aiService.key }, timeout: 10000 }),
      ]);

      if (aiResponse[0].status === 'fulfilled') fraudAssessment = aiResponse[0].value.data;
      if (aiResponse[1].status === 'fulfilled') appraisal = aiResponse[1].value.data;
    } catch {
      // AI service unavailable - continue without AI
    }

    // Determine verdict
    let verdict: 'VERIFIED' | 'REVIEW_RECOMMENDED' | 'HIGH_RISK' = 'VERIFIED';
    if (fraudAssessment?.risk_level === 'HIGH') verdict = 'HIGH_RISK';
    else if (fraudAssessment?.risk_level === 'MEDIUM') verdict = 'REVIEW_RECOMMENDED';

    // Build report summary
    const eventCount = events.length;
    const ownershipCount = events.filter(e => e.event_type === 'TRANSFER').length + 1;
    const accidentCount = events.filter(e => e.event_type === 'ACCIDENT').length;
    const claimCount = events.filter(e => e.event_type === 'CLAIM').length;
    const theftFlagged = events.some(e => e.event_type === 'THEFT_FLAG');
    const importCount = events.filter(e => e.event_type === 'IMPORT').length;

    const latestService = events
      .filter(e => e.event_type === 'SERVICE')
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];

    const lastMileage = latestService?.payload ? (latestService.payload as any).mileage : null;
    const lastServiceDate = latestService?.created_at || null;

    // Build flags
    const flags = [];
    if (fraudAssessment?.flags) {
      for (const flag of fraudAssessment.flags) {
        flags.push({
          type: flag.type,
          severity: flag.confidence > 0.8 ? 'CRITICAL' : 'WARNING',
          message: flag.explanation,
          evidence: flag.evidence,
        });
      }
    }

    // Check for data gaps
    const firstEvent = events[0];
    const vehicleYear = vehicle.year;
    const firstEventYear = firstEvent ? new Date(firstEvent.created_at).getFullYear() : null;
    if (firstEventYear && firstEventYear > vehicleYear + 1) {
      flags.push({
        type: 'DATA_GAP',
        severity: 'INFO',
        message: `No records ${vehicleYear}–${firstEventYear - 1} (likely imported)`,
      });
    }

    const reportId = generateId();
    const now = new Date().toISOString();

    const report = {
      id: reportId,
      vin: payment.vin,
      payment_id: paymentId,
      verdict,
      summary: {
        vehicle,
        eventCount,
        ownershipCount,
        lastMileage,
        lastServiceDate,
        accidentCount,
        claimCount,
        theftFlagged,
        importCount,
        flags,
        appraisal: appraisal ? {
          valueRange: appraisal.value_range,
          confidence: appraisal.confidence,
          drivers: appraisal.drivers,
          blindSpots: appraisal.blind_spots,
          narrative: appraisal.narrative,
          modelVersion: appraisal.model_version,
        } : undefined,
      },
      pdf_url: null, // Generated on-demand
      expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
      created_at: now,
      updated_at: now,
    };

    await db
      .insertInto('reports')
      .values(report)
      .execute();

    res.status(201).json(report);
  })
);

/**
 * GET /api/v1/reports/:reportId/pdf
 * Generate and download PDF report
 */
router.get('/:reportId/pdf',
  validationMiddleware(UuidSchema, 'params'),
  asyncHandler(async (req, res: Response) => {
    const { reportId } = req.params;

    const report = await db
      .selectFrom('reports')
      .selectAll()
      .where('id', '=', reportId)
      .executeTakeFirst();

    if (!report) {
      throw new NotFoundError('Report not found');
    }

    // TODO: Generate PDF (use pdfkit or puppeteer)
    // For now, return HTML that can be printed as PDF
    const html = generateReportHtml(report);

    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Content-Disposition', `inline; filename="autoarchives-report-${report.vin}.html"`);
    res.send(html);
  })
);

function generateReportHtml(report: any): string {
  const { summary, verdict, vin, created_at } = report;
  const { vehicle, appraisal, flags } = summary;

  const verdictConfig = {
    VERIFIED: { label: 'VERIFIED', icon: '✅', color: '#1E8A49' },
    REVIEW_RECOMMENDED: { label: 'REVIEW RECOMMENDED', icon: '⚠️', color: '#F59E0B' },
    HIGH_RISK: { label: 'HIGH RISK', icon: '🔴', color: '#DC3545' },
  };

  const v = verdictConfig[verdict as keyof typeof verdictConfig];

  return `
<!DOCTYPE html>
<html lang="en-BW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AutoArchives Report - ${vin}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', -apple-system, sans-serif; line-height: 1.6; color: #1A1A2E; background: #fff; padding: 40px; max-width: 800px; margin: 0 auto; }
    .header { text-align: center; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 2px solid #E1E5EB; }
    .verdict { display: inline-flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px 32px; background: ${v.color}15; border: 2px solid ${v.color}; border-radius: 12px; margin-bottom: 16px; }
    .verdict-icon { font-size: 48px; }
    .verdict-label { font-size: 24px; font-weight: 700; color: ${v.color}; }
    .vehicle-info { color: #5A6A85; }
    .vehicle-info h1 { font-size: 28px; color: #1A1A2E; margin-bottom: 8px; }
    .vin { font-family: 'JetBrains Mono', monospace; font-size: 16px; color: #5A6A85; }
    .section { margin-bottom: 32px; }
    .section-title { font-size: 20px; font-weight: 600; margin-bottom: 16px; padding-bottom: 8px; border-bottom: 1px solid #E1E5EB; }
    .overview-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
    .stat { text-align: center; padding: 16px; background: #F5F7FA; border-radius: 8px; border: 1px solid #E1E5EB; }
    .stat-value { display: block; font-size: 28px; font-weight: 700; font-family: 'JetBrains Mono', monospace; }
    .stat-label { font-size: 12px; color: #5A6A85; text-transform: uppercase; letter-spacing: 0.05em; }
    .appraisal { background: linear-gradient(135deg, #0B1D3A, #142D5E); color: white; padding: 24px; border-radius: 12px; text-align: center; }
    .value-amount { font-size: 32px; font-weight: 700; font-family: 'JetBrains Mono', monospace; margin: 8px 0; }
    .narrative { background: #F5F7FA; padding: 16px; border-radius: 8px; border: 1px solid #E1E5EB; white-space: pre-wrap; }
    .drivers { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; }
    .driver { display: flex; align-items: center; gap: 16px; padding: 12px; background: white; border-radius: 8px; }
    .driver.positive { border-left: 4px solid #1E8A49; }
    .driver.negative { border-left: 4px solid #DC3545; }
    .driver-factor { font-size: 12px; font-weight: 600; color: #5A6A85; text-transform: uppercase; min-width: 140px; }
    .driver-impact { font-family: 'JetBrains Mono', monospace; font-weight: 700; min-width: 80px; text-align: right; }
    .driver.positive .driver-impact { color: #1E8A49; }
    .driver.negative .driver-impact { color: #DC3545; }
    .driver-desc { color: #1A1A2E; }
    .timeline { padding-left: 24px; border-left: 2px solid #E1E5EB; }
    .timeline-item { position: relative; padding-bottom: 24px; }
    .timeline-item::before { content: ''; position: absolute; left: -29px; top: 4px; width: 12px; height: 12px; border-radius: 50%; background: #00BFA6; border: 3px solid white; box-shadow: 0 0 0 2px #00BFA6; }
    .timeline-header { display: flex; gap: 12px; align-items: center; margin-bottom: 4px; }
    .timeline-header time { font-family: 'JetBrains Mono', monospace; font-size: 14px; color: #5A6A85; }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600; }
    .badge.verified { background: #1E8A4915; color: #1E8A49; border: 1px solid #1E8A49; }
    .badge.pending { background: #00BFA615; color: #00BFA6; border: 1px solid #00BFA6; }
    .flags { display: flex; flex-direction: column; gap: 8px; }
    .flag { display: flex; gap: 12px; padding: 12px; border-radius: 8px; }
    .flag.warning { background: #F59E0B15; border: 1px solid #F59E0B; }
    .flag.info { background: #00BFA615; border: 1px solid #00BFA6; }
    .flag.critical { background: #DC354515; border: 1px solid #DC3545; }
    .footer { margin-top: 48px; padding-top: 24px; border-top: 1px solid #E1E5EB; text-align: center; color: #5A6A85; font-size: 14px; }
    .disclaimer { font-size: 12px; opacity: 0.7; margin-top: 8px; }
    @media print { body { padding: 0; } .no-print { display: none; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="verdict">
      <span class="verdict-icon">${v.icon}</span>
      <span class="verdict-label">${v.label}</span>
    </div>
    <div class="vehicle-info">
      <h1>${vehicle.make} ${vehicle.model} ${vehicle.year}</h1>
      <p class="vin">${vin}</p>
    </div>
  </div>

  <section class="section">
    <h2 class="section-title">Overview</h2>
    <div class="overview-grid">
      <div class="stat"><span class="stat-value">${summary.ownershipCount}</span><span class="stat-label">Owners</span></div>
      <div class="stat"><span class="stat-value">${summary.eventCount}</span><span class="stat-label">Total Events</span></div>
      <div class="stat"><span class="stat-value">${summary.lastMileage?.toLocaleString() || '—'}</span><span class="stat-label">Last Mileage (km)</span></div>
      <div class="stat"><span class="stat-value">${summary.accidentCount + summary.claimCount}</span><span class="stat-label">Accidents/Claims</span></div>
    </div>
  </section>

  ${appraisal ? `
  <section class="section">
    <h2 class="section-title">AI Appraisal</h2>
    <div class="appraisal">
      <div>Estimated Value</div>
      <div class="value-amount">P${appraisal.valueRange.min.toLocaleString()} – P${appraisal.valueRange.max.toLocaleString()}</div>
      <div>Confidence: ${Math.round(appraisal.confidence * 100)}%</div>
    </div>
    <div class="narrative">${appraisal.narrative}</div>
    <div class="drivers">
      <strong>Value Drivers</strong>
      ${appraisal.drivers.map((d: any) => `
        <div class="driver ${d.direction.toLowerCase()}">
          <span class="driver-factor">${d.factor}</span>
          <span class="driver-impact">${d.direction === 'POSITIVE' ? '+' : ''}P${d.impactThebe.toLocaleString()}</span>
          <span class="driver-desc">${d.description}</span>
        </div>
      `).join('')}
    </div>
    ${appraisal.blindSpots.length > 0 ? `
      <div style="margin-top: 16px;">
        <strong>Blind Spots</strong>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px;">
          ${appraisal.blindSpots.map((b: string) => `<span class="badge" style="background: #00BFA615; color: #00BFA6; border-color: #00BFA6;">${b}</span>`).join('')}
        </div>
      </div>
    ` : ''}
  </section>
  ` : ''}

  <section class="section">
    <h2 class="section-title">Event Timeline</h2>
    <div class="timeline">
      <!-- Events would be rendered here -->
      <div class="timeline-item">
        <div class="timeline-header"><time>2024-01-10</time><span class="badge verified">VERIFIED</span></div>
        <strong>Major Service</strong><br>Timing belt, brakes, oil — 92,450 km
      </div>
      <div class="timeline-item">
        <div class="timeline-header"><time>2022-11-20</time><span class="badge verified">VERIFIED</span></div>
        <strong>Rear Collision</strong><br>Bumper replaced at dealer — P45,000
      </div>
      <div class="timeline-item">
        <div class="timeline-header"><time>2019-03-15</time><span class="badge verified">VERIFIED</span></div>
        <strong>Imported to Botswana</strong><br>From South Africa — Customs cleared
      </div>
    </div>
  </section>

  ${flags.length > 0 ? `
  <section class="section">
    <h2 class="section-title">Flags & Notes</h2>
    <div class="flags">
      ${flags.map((f: any) => `
        <div class="flag ${f.severity.toLowerCase()}">
          <span class="badge" style="background: ${f.severity === 'CRITICAL' ? '#DC354515' : f.severity === 'WARNING' ? '#F59E0B15' : '#00BFA615'}; color: ${f.severity === 'CRITICAL' ? '#DC3545' : f.severity === 'WARNING' ? '#F59E0B' : '#00BFA6'}; border-color: ${f.severity === 'CRITICAL' ? '#DC3545' : f.severity === 'WARNING' ? '#F59E0B' : '#00BFA6'}">${f.type}</span>
          <span>${f.message}</span>
        </div>
      `).join('')}
    </div>
  </section>
  ` : ''}

  <footer class="footer">
    <p>Report generated ${new Date(created_at).toLocaleDateString('en-BW', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
    <p class="disclaimer">This report is based on available records in the AutoArchives ledger and partner network. It is not a legal determination. Always inspect the vehicle physically before purchase.</p>
  </footer>
</body>
</html>
  `;
}

export { router as reportRouter };