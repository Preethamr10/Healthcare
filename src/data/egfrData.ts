export const stabilityData = [
  { mutation: "Wild Type", ddG: 0.0, interpretation: "Reference baseline" },
  { mutation: "L858R",     ddG: -0.8, interpretation: "Mild stabilizing / activating structural shift" },
  { mutation: "T790M",     ddG: 2.3,  interpretation: "Strong destabilizing resistance-associated effect" },
  { mutation: "C797S",     ddG: 1.4,  interpretation: "Destabilizing resistance-associated effect" },
  { mutation: "G719S",     ddG: -0.4, interpretation: "Mild stabilizing / activating effect" },
  { mutation: "Exon 20 Ins", ddG: 1.9, interpretation: "Destabilizing insertion-associated effect" }
];

export const ramachandranData = [
  { mutation: "Wild Type",   favored: 95, allowed: 4,  outliers: 1 },
  { mutation: "L858R",       favored: 93, allowed: 5,  outliers: 2 },
  { mutation: "T790M",       favored: 90, allowed: 7,  outliers: 3 },
  { mutation: "C797S",       favored: 89, allowed: 7,  outliers: 4 },
  { mutation: "G719S",       favored: 92, allowed: 6,  outliers: 2 },
  { mutation: "Exon 20 Ins", favored: 88, allowed: 7,  outliers: 5 }
];

export const networkData = [
  { protein: "EGFR",   degree: 10, betweenness: 0.68, closeness: 0.92, role: "Receptor hub" },
  { protein: "GRB2",   degree: 4,  betweenness: 0.18, closeness: 0.63, role: "Adaptor protein" },
  { protein: "PIK3CA", degree: 3,  betweenness: 0.07, closeness: 0.58, role: "PI3K pathway" },
  { protein: "AKT1",   degree: 3,  betweenness: 0.09, closeness: 0.58, role: "Survival signalling" },
  { protein: "KRAS",   degree: 3,  betweenness: 0.08, closeness: 0.58, role: "MAPK pathway" },
  { protein: "STAT3",  degree: 2,  betweenness: 0.02, closeness: 0.52, role: "Transcriptional signalling" },
  { protein: "SRC",    degree: 2,  betweenness: 0.05, closeness: 0.55, role: "Kinase signalling" },
  { protein: "SHC1",   degree: 3,  betweenness: 0.06, closeness: 0.57, role: "Adaptor protein" },
  { protein: "CBL",    degree: 2,  betweenness: 0.03, closeness: 0.50, role: "Ubiquitin ligase" },
  { protein: "ERBB2",  degree: 3,  betweenness: 0.10, closeness: 0.60, role: "Co-receptor" },
  { protein: "SOS1",   degree: 2,  betweenness: 0.04, closeness: 0.53, role: "GEF for RAS" },
  { protein: "RAF1",   degree: 2,  betweenness: 0.03, closeness: 0.51, role: "MAPK kinase" },
  { protein: "MTOR",   degree: 2,  betweenness: 0.04, closeness: 0.52, role: "mTOR pathway" }
];

export const rankingData = [
  { mutation: "Wild Type",   ddG: 0.0,  favored: 95, outliers: 1, overallImpact: "Normal baseline",                 rank: 6, type: "Reference" },
  { mutation: "L858R",       ddG: -0.8, favored: 93, outliers: 2, overallImpact: "Moderate activating impact",      rank: 4, type: "Activating" },
  { mutation: "G719S",       ddG: -0.4, favored: 92, outliers: 2, overallImpact: "Moderate atypical impact",        rank: 5, type: "Activating" },
  { mutation: "C797S",       ddG: 1.4,  favored: 89, outliers: 4, overallImpact: "High resistance-associated",      rank: 3, type: "Resistance" },
  { mutation: "Exon 20 Ins", ddG: 1.9,  favored: 88, outliers: 5, overallImpact: "High drug-resistance-associated", rank: 2, type: "Resistance" },
  { mutation: "T790M",       ddG: 2.3,  favored: 90, outliers: 3, overallImpact: "Very high resistance impact",     rank: 1, type: "Resistance" }
];

export const ppiNodes = [
  { id: "EGFR" }, { id: "GRB2" }, { id: "PIK3CA" }, { id: "AKT1" },
  { id: "KRAS" }, { id: "STAT3" }, { id: "SRC" }, { id: "SHC1" },
  { id: "CBL" }, { id: "ERBB2" }, { id: "SOS1" }, { id: "RAF1" }, { id: "MTOR" }
];

export const ppiLinks = [
  { source: "EGFR", target: "GRB2" }, { source: "EGFR", target: "PIK3CA" },
  { source: "EGFR", target: "AKT1" }, { source: "EGFR", target: "KRAS" },
  { source: "EGFR", target: "STAT3" }, { source: "EGFR", target: "SRC" },
  { source: "EGFR", target: "SHC1" }, { source: "EGFR", target: "CBL" },
  { source: "EGFR", target: "ERBB2" }, { source: "EGFR", target: "SOS1" },
  { source: "GRB2", target: "SHC1" }, { source: "GRB2", target: "SOS1" },
  { source: "KRAS", target: "RAF1" }, { source: "AKT1", target: "MTOR" },
  { source: "PIK3CA", target: "AKT1" }
];
