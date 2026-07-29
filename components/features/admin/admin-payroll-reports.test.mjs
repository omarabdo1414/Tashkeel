import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('payroll and reports expose their approved operational hierarchy', () => {
  const payroll = fs.readFileSync('components/features/admin/AdminPayrollOverview.tsx', 'utf8');
  const reports = fs.readFileSync('components/features/admin/AdminReportsOverview.tsx', 'utf8');

  for (const label of ['Payout ledger', 'Gross payout', 'Pending amount', 'Payout date']) {
    assert.match(payroll, new RegExp(label));
  }

  for (const label of ['Platform reports', 'Learning', 'Engagement', 'Feedback', 'Revenue']) {
    assert.match(reports, new RegExp(label));
  }

  assert.doesNotMatch(payroll, /toast\.success|Export complete|Retry complete/);
});

test('payroll provides honest local filters and responsive payout records', () => {
  const payroll = fs.readFileSync('components/features/admin/AdminPayrollOverview.tsx', 'utf8');

  assert.match(payroll, /^'use client';/);
  assert.match(payroll, /useState/);
  assert.match(payroll, /Payout period/);
  assert.match(payroll, /Payout status/);
  assert.match(payroll, /hidden lg:block/);
  assert.match(payroll, /lg:hidden/);
  assert.match(payroll, /Not paid/);
  assert.match(payroll, /No payouts match these filters/);
  assert.doesNotMatch(payroll, /<button|Export|Retry|Mark paid/);
});

test('reports keep summaries server-rendered and chart props serializable', () => {
  const reports = fs.readFileSync('components/features/admin/AdminReportsOverview.tsx', 'utf8');
  const charts = fs.readFileSync('components/features/admin/AdminReportsCharts.tsx', 'utf8');

  assert.doesNotMatch(reports, /['"]use client['"]/);
  assert.match(reports, /AdminReportsCharts trend=\{trend\}/);
  assert.match(charts, /^'use client';/);
  assert.match(charts, /trend: AdminReportTrendPoint\[\]/);
  assert.match(charts, /role=\{'img'\}/);
  assert.match(charts, /aria-label=/);
  assert.match(charts, /Report category breakdown/);
});

test('report charts use semantic colors and honest indexed EGP context', () => {
  const charts = fs.readFileSync('components/features/admin/AdminReportsCharts.tsx', 'utf8');

  for (const color of ['success', 'info', 'accent', 'base-300']) {
    assert.match(charts, new RegExp(`var\\(--color-${color}\\)`));
  }

  assert.match(charts, /currency: 'EGP'/);
  assert.match(charts, /Week 1 = 100/);
  assert.doesNotMatch(charts, /currency: 'USD'|\/ 3000|\/ 60000/);
});

test('admin routes compose the approved payroll and report fixtures', () => {
  const payrollRoute = fs.readFileSync('app/admin/payroll/page.tsx', 'utf8');
  const reportsRoute = fs.readFileSync('app/admin/reports/page.tsx', 'utf8');

  assert.match(payrollRoute, /AdminPayrollOverview payouts=\{adminPreviewFixtures\.payroll\}/);
  assert.match(reportsRoute, /summaries=\{adminPreviewFixtures\.reportSummaries\}/);
  assert.match(reportsRoute, /trend=\{adminPreviewFixtures\.reportTrend\}/);
  assert.doesNotMatch(payrollRoute, /RoutePlaceholder/);
  assert.doesNotMatch(reportsRoute, /RoutePlaceholder/);
});
