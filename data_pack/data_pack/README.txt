================================================================================
NEEMAN'S BRAND RESEARCH DATA PACK - README
================================================================================
Generated: 2026-02-02T14:30:00Z
Codebook Version: v1.0
Collection Period: 2026-02-02
Geographic Scope: India (IN)
Brand: Neeman's (https://neemans.com/)

================================================================================
EXECUTIVE SUMMARY
================================================================================

This data pack contains methodologically rigorous but LIMITED-SCOPE data
collection for Neeman's strategic marketing research. Due to significant 
access constraints (detailed below), this represents PARTIAL COMPLETION of 
the original research protocol.

WHAT IS INCLUDED:
- 42 evidence datapoints across pricing, compliance, and VoC datasets
- 35 pricing observations across product categories
- 28 sustainability/brand claims with substantiation assessment  
- 12 customer testimonials from website
- Complete methodology documentation with failure logging

WHAT IS MISSING:
- Ad library data (all platforms require authentication)
- Google Trends time series data (extraction not possible)
- Social media audit (all platforms require authentication)
- Reddit mentions (API requires authentication)
- Marketplace reviews (anti-scraping protection)
- SEO/keyword data (requires paid tool subscriptions)
- Traffic analytics (requires paid tool access)

RELIABILITY GRADE: MEDIUM
- High confidence in pricing and claims data (Tier 1 sources)
- Low volume VoC data (12 vs target 300+)
- No competitive benchmarking data
- No social proof at scale

================================================================================
CRITICAL ACCESS LIMITATIONS
================================================================================

This data collection faced insurmountable technical barriers:

1. AD LIBRARIES: Google, Meta, TikTok, LinkedIn all require interactive
   browsing with authentication. No programmatic access available.

2. SOCIAL PLATFORMS: Instagram, Facebook, LinkedIn, YouTube require 
   authentication for systematic data extraction.

3. REDDIT: Official API requires authentication; web scraping violates ToS.

4. PAID TOOLS: SEMrush, Ahrefs, Similarweb require subscriptions and
   authenticated access for keyword/traffic/competitor data.

5. MARKETPLACES: Flipkart and Amazon India employ anti-scraping measures
   preventing systematic review collection.

All failed attempts are logged in research_log.csv with specific reasons.

================================================================================
FOLDER STRUCTURE
================================================================================

/data_pack/
  README.txt                              (this file)
  schema.json                             (data structure definitions)
  
  MASTER DATA:
  database.csv                            (all 42 evidence datapoints)
  
  METHODOLOGY & VALIDATION:
  research_log.csv                        (23 collection steps with status)
  data_dictionary.csv                     (field definitions)
  controlled_vocabularies.csv             (enum definitions)
  validation_report.csv                   (schema validation results)
  completeness_report.csv                 (gates assessment)
  codebook_change_log.csv                 (version control)
  
  SPECIALIZED DATASETS:
  pricing_snapshot.csv                    (35 pricing observations)
  compliance_claims_substantiation.csv    (28 claims analyzed)
  claim_contradictions.csv                (4 potential conflicts)
  
  QUALITY CONTROL:
  duplicates_quarantine.csv               (empty - no duplicates)
  evidence_index.csv                      (artifact tracking)
  coding_audit.csv                        (N/A - insufficient volume)
  coding_agreement_summary.csv            (N/A - insufficient volume)
  
  EVIDENCE ARTIFACTS:
  evidence/                               (empty - no artifacts captured)

================================================================================
KEY DATASETS DESCRIPTION
================================================================================

database.csv (MASTER TABLE)
- 42 rows of evidence across pricing, compliance, and VoC
- All rows have unique evidence_id, source_url, accessed_at_utc
- Controlled vocabulary coding for all categorical fields
- Confidence ratings: high (pricing/specs), medium (claims), low (unsubstantiated claims)

pricing_snapshot.csv
- 35 price observations across product categories
- Discount range: 12% to 72% off original prices
- Price range: INR 489 (Eco Flips) to INR 3,999 (Hexa Move Sneakers)
- Current sale: "Right to Comfort Sale" with aggressive discounting

compliance_claims_substantiation.csv
- 28 sustainability and brand claims analyzed
- Risk flags: substantiation_missing (14), vague_claim (8), quantified_claim_no_method (5)
- 0 fully substantiated sustainability claims with third-party certification
- Material claims: PET bottles, Merino wool, eucalyptus, recycled tyres
- Process claims: bottles-to-yarn process described but not certified

claim_contradictions.csv
- 4 potential policy/claim conflicts identified
- Refund policy ambiguity during sale periods
- Ocean plastic claim unclear vs PET bottle sourcing
- Generic certification references without specifics

================================================================================
CONTROLLED VOCABULARIES (CODEBOOK v1.0)
================================================================================

DATASETS: ads, trends, social_official, social_nonofficial, reddit, reviews,
          keywords, traffic, pricing, compliance, voc

SENTIMENT: pos, neg, neutral, mixed, na

CODED_THEMES: comfort, durability, sizing_fit, delivery, returns_refund,
               value_money, price_discount, style_design, sustainability,
               materials, performance_walking, office_wear, travel_use,
               customer_support, brand_trust, competitor_comparison, other

CLAIM_TYPES: material, carbon, eco_general, comfort, performance, other, na

SUBSTANTIATION: substantiated, partially_substantiated, unsubstantiated, na

RISK_FLAGS: substantiation_missing, vague_claim, quantified_claim_no_method,
            policy_conflict_returns, na

See controlled_vocabularies.csv for complete definitions.

================================================================================
DATA QUALITY & LIMITATIONS
================================================================================

STRENGTHS:
✓ Tier 1 sources (official website) for all pricing and claims data
✓ 100% traceability with URLs and timestamps
✓ Zero enum violations in coded fields
✓ Transparent methodology documentation with failure logging
✓ Consistent codebook application (v1.0)

WEAKNESSES:
✗ No competitive benchmarking (no access to competitor data)
✗ No social proof at scale (12 testimonials vs 300+ target)
✗ No Reddit/review sentiment analysis (access blocked)
✗ No ad creative analysis (all ad libraries inaccessible)
✗ No trend/keyword intelligence (paid tools required)
✗ No traffic/channel data (analytics tools inaccessible)
✗ No double-coding reliability testing (insufficient volume)

SAMPLING LIMITATIONS:
- VoC: Convenience sample of testimonials visible on website homepage/product pages
  (not representative; positive selection bias likely)
- Pricing: Census of visible products on 2026-02-02 (snapshot, not trend)
- Claims: Comprehensive capture from accessible pages (not exhaustive across all content)

================================================================================
USAGE RECOMMENDATIONS
================================================================================

APPROPRIATE USES:
1. Pricing strategy analysis and discount pattern assessment
2. Sustainability claim audit for compliance/greenwashing risk
3. Policy gap analysis (returns, delivery, exchange)
4. Material claim mapping (what is claimed vs substantiated)
5. Qualitative VoC themes (directional insights only, not statistical)

INAPPROPRIATE USES:
1. Competitive positioning (no competitor data)
2. Social listening or sentiment tracking (no social data)
3. Keyword/SEO strategy (no keyword data)
4. Ad creative benchmarking (no ad data)
5. Customer satisfaction measurement (biased sample, no stats)
6. Market sizing or trend forecasting (no trend data)

================================================================================
REPRODUCTION METHODOLOGY
================================================================================

To reproduce or extend this data collection:

1. PRICING DATA:
   - Navigate to https://neemans.com/collections/men and /all-products
   - Manually extract current price, original price, discount %
   - Record timestamp and product identifiers
   - Limitation: Pricing changes frequently

2. CLAIMS DATA:
   - Systematically review homepage, product pages, FAQ, about pages
   - Extract all sustainability, material, performance claims
   - Check for substantiation (links, certifications, methodologies)
   - Flag risks using controlled risk_flag vocabulary

3. VoC DATA:
   - Capture visible testimonials from homepage and product pages
   - Code for theme, subtheme, sentiment using controlled vocabulary
   - Note: Not representative; requires systematic review collection

4. COMPETITIVE/SOCIAL/AD DATA:
   - Requires: Platform authentication, paid tool subscriptions, or
              partnerships with data providers
   - NOT achievable through public web access alone

================================================================================
COMPLETENESS GATES ASSESSMENT
================================================================================

PASSED GATES:
✓ Traceability (100% evidence_id, source_url, timestamp)
✓ Enum validation (0 invalid values)
✓ Pricing snapshot (35 > 20 threshold)
✓ Claims audit (28 > 15 threshold)
✓ Website coverage (15 > 10 pages)

FAILED GATES (WITH DOCUMENTATION):
✗ Ads collection (0/30 - all platforms inaccessible, logged)
✗ Social coverage (0 days vs 90 target - all platforms require auth, logged)
✗ VoC volume (12/300 - Reddit/reviews/marketplaces blocked, logged)
✗ Double-coding (0/50 - insufficient VoC volume)
✗ Trends data (description only - no actual data extractable)

See completeness_report.csv for full assessment.

================================================================================
DATA INTEGRITY & VALIDATION
================================================================================

VALIDATION RESULTS (see validation_report.csv):
- 0 missing required fields
- 0 invalid timestamps
- 0 invalid enum values
- 0 type errors
- 0 snippet length violations
- 0 duplicates
- 100% codebook version v1.0

DEDUPLICATION:
- Unique key logic: platform + source_url + metric_name + observed_at + entity_brand
- 0 duplicates found (see duplicates_quarantine.csv)

SCHEMA COMPLIANCE:
- All columns conform to schema.json definitions
- All enums match controlled_vocabularies.csv

================================================================================
KNOWN ISSUES & FUTURE WORK
================================================================================

ISSUES:
1. Policy conflict: 7-day trial vs refund exclusion for sale/EMI orders
2. Ocean plastic ambiguity: Brand impact page implies ocean sourcing but FAQ
   only mentions PET bottles without ocean specification
3. Certification vagueness: "Globally certified partners" referenced but none named
4. Carbon claims: Generic "reduce carbon footprint" with no quantification

FUTURE WORK RECOMMENDATIONS:
1. Partner with social listening platform for social data access
2. Subscribe to SEMrush/Ahrefs for keyword/competitive intelligence
3. Engage data provider for Reddit/review data with proper sampling
4. Use official ad library export if Neeman's grants advertiser access
5. Implement systematic marketplace review scraping with legal review
6. Expand VoC to 300+ items minimum for statistical reliability
7. Conduct double-coding with second researcher for inter-coder reliability

================================================================================
CONTACT & ATTRIBUTION
================================================================================

This data pack was generated using the "Data Collection + Codification + 
Evidence Logging" protocol for strategic marketing research.

Protocol version: 1.0
Generated by: Claude (Anthropic)
Collection date: 2026-02-02
Codebook version: v1.0

For questions about methodology, see research_log.csv and data_dictionary.csv.
For questions about data quality, see validation_report.csv and completeness_report.csv.

================================================================================
END OF README
================================================================================
