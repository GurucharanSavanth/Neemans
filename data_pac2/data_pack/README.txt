DATA PACK — Neeman’s (eco-conscious footwear)
Codebook version: 1.0.0
Generated (accessed_at_utc): 2026-02-01T19:36:14+00:00

Folder structure:
- database.csv: Master table (all datapoints)
- evidence/: proof artifacts (text captures) named by evidence_id
- raw_*.csv: raw observation tables (no coding fields)
- coded_*.csv: coded tables referencing evidence_id
- research_log.csv: step-by-step collection attempts, including failures and reasons
- schema.json + data_dictionary.csv: schema + codebook
- validation_report.csv + completeness_report.csv: QA checks and gate results
- manifest.csv: file checksums and row counts; includes data_pack.zip sha256

Known limitations (logged in completeness_report/research_log):
- Google Ads Transparency Center and Meta Ad Library were not accessible in this environment (login/JS).
- Google Trends explore data not extractable from HTML (new UI / JS dependency).
- Official social posts (Instagram/Facebook/X/YouTube/LinkedIn) could not be comprehensively extracted due to platform restrictions and/or throttling.
- Reddit and review sampling volumes are below requested thresholds due to environment/tool-call limits.

Reproduction steps (human):
1) Visit each source_url and confirm the raw_text_snippet/metric_value.
2) For platforms requiring export (ads libraries, trends), use official export/CSV where available.
3) Replace placeholder/empty dataset CSVs with exported data, keeping the schema and codebook_version consistent.
