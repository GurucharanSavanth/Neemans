NEEMANS DATA PACK - README
==========================

Generated: 2026-02-01T19:39:45Z
Codebook Version: 1.0.0
Brand: Neemans (eco-conscious footwear)
Primary Geo: India (IN)

FOLDER STRUCTURE
----------------
/data_pack/
  - database.csv (Master table with all datapoints)
  - data_dictionary.csv (Codebook with controlled vocabularies)
  - research_log.csv (Step-by-step collection methodology)
  - schema.json (JSON schema for validation)
  - validation_report.csv (Schema validation results)
  - completeness_report.csv (Completeness gate checks)
  - duplicates_quarantine.csv (Duplicate records)
  - codebook_change_log.csv (Version history)
  - evidence_index.csv (Evidence artifact index)
  - reddit_subreddit_distribution.csv (Reddit coverage)
  - claim_contradictions.csv (Claim inconsistency tracking)
  - coding_audit.csv (Double-coding QA records)
  - coding_agreement_summary.csv (Inter-coder reliability)
  - manifest.csv (File inventory with hashes)
  - README.txt (This file)
  - evidence/ (Proof artifacts folder)

  Raw Data:
  - raw_ads.csv, raw_social_posts.csv, raw_reviews.csv, raw_reddit.csv

  Coded Data:
  - coded_voc.csv, coded_claims.csv

  Ads Data:
  - ads_google_transparency.csv, ads_meta_library.csv, ads_other_platforms.csv

  Trends Data:
  - trends_worldwide_timeseries.csv, trends_india_timeseries.csv, trends_related_queries.csv

  Social Data:
  - social_official_posts.csv, social_official_engagement_summary.csv
  - social_comments_sample.csv, social_nonofficial_mentions.csv

  Reddit Data:
  - reddit_mentions.csv

  Reviews Data:
  - reviews_neemans_site.csv, reviews_marketplaces.csv, voc_theme_coding.csv

  Traffic/Keywords:
  - competitor_traffic_similarweb.csv, keyword_clusters_semrush.csv, keyword_gap_semrush.csv

  Pricing:
  - pricing_snapshot.csv

  Compliance:
  - compliance_claims_substantiation.csv

SAMPLING RULES
--------------
- Ads: All visible ads from official ad libraries (Google, Meta) with India filter
- Social: Publicly available posts (login-restricted content excluded)
- Reddit/Reviews: Structured sampling from search results, last 12 months
- Trends: Google Trends interest_over_time and related queries
- Pricing: Key SKU categories with visible pricing

KNOWN LIMITATIONS
-----------------
1. Instagram audit failed due to login requirement
2. Google Trends Worldwide comparison failed (page error)
3. VoC sample size (9) below target (300) due to limited search results
4. Double-coded items (9) below target (50)
5. Similarweb data limited to publicly available comparison metrics
6. No access to SEMrush/Ahrefs for full keyword gap analysis

REPRODUCTION STEPS
------------------
1. Google Ads Transparency: Visit https://adstransparency.google.com/advertiser/AR03355710656203456513?region=IN
2. Meta Ad Library: Search "neemans" with India filter at https://www.facebook.com/ads/library/
3. Google Trends: Compare keywords at https://trends.google.com/trends/explore?geo=IN&q=neemans
4. Website: Review claims at https://neemans.com/ and https://neemans.com/pages/brand-impact

DATA SOURCE TIERS
-----------------
Tier 1: Official ad libraries, brand website, Google Trends
Tier 2: Reputable media, review platforms (MouthShut, Quora)
Tier 3: Tool dashboards (Similarweb estimates with caveats)

CONTROLLED VOCABULARIES
-----------------------
Dataset: ads, trends, social_official, social_nonofficial, reddit, reviews, keywords, traffic, pricing, compliance
Sentiment: pos, neg, neutral, mixed, na
Issue Type: product, process, support, na
Funnel Stage: awareness, consideration, conversion, retention, na
Intent Stage: informational, commercial, transactional, navigational, na
Coded Theme: comfort, durability, sizing_fit, delivery, returns_refund, value_money, price_discount, style_design, sustainability, materials, performance_walking, office_wear, travel_use, customer_support, brand_trust, competitor_comparison, influencer_ugc, other
Claim Type: material, carbon, eco_general, comfort, performance, other, na
Substantiation Status: substantiated, partially_substantiated, unsubstantiated, na
Risk Flag: substantiation_missing, vague_claim, quantified_claim_no_method, before_after_no_context, misleading_comparison, no_disclosure_paid_partnership, inconsistent_claim_across_channels, policy_conflict_returns, pricing_opacity, data_privacy_unclear, na

For questions about this data pack, refer to data_dictionary.csv for field definitions.
