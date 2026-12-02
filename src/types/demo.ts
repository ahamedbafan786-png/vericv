export type VerdictStatus = 'verified' | 'partial' | 'flagged' | 'contradicted';

export interface StageVerdict {
  id: number;
  name: string;
  subtitle: string;
  status: VerdictStatus;
  detail: string;
  iconType: 'check' | 'triangle' | 'x';
}

export interface CandidateProfile {
  id: 'clean' | 'flagged';
  name: string;
  role: string;
  score: number;
  verdictBadge: string;
  summary: string;
  stages: StageVerdict[];
}

export const DEMO_PROFILES: Record<'clean' | 'flagged', CandidateProfile> = {
  clean: {
    id: 'clean',
    name: 'Alex Rivera',
    role: 'Senior Backend Engineer',
    score: 8,
    verdictBadge: 'LOW RISK · VERIFIED',
    summary: 'Claimed skills fully supported by project evidence. No anomalies detected.',
    stages: [
      {
        id: 1,
        name: 'Semantic Skill Cross-Examination',
        subtitle: 'Gemini 3.5 deep evidence verification',
        status: 'verified',
        detail: 'All 14 claimed skills verified with high commit density and valid PR evidence.',
        iconType: 'check'
      },
      {
        id: 2,
        name: 'Dual-Signal AI Text Detection',
        subtitle: 'RoBERTa + Gemini composite confidence',
        status: 'verified',
        detail: 'Human authorship confidence 96%. RoBERTa + Gemini composite score normal.',
        iconType: 'check'
      },
      {
        id: 3,
        name: 'Cross-Candidate Plagiarism Detection',
        subtitle: 'Semantic embeddings cosine similarity',
        status: 'verified',
        detail: 'Cosine similarity < 0.12 across global submission database. Unique portfolio structure.',
        iconType: 'check'
      },
      {
        id: 4,
        name: 'Chronological Consistency Engine',
        subtitle: 'Multi-institutional timeline validation',
        status: 'verified',
        detail: 'Timeline aligns perfectly with university records and primary employment verification.',
        iconType: 'check'
      },
      {
        id: 5,
        name: 'Visual Adversarial Injection Audit',
        subtitle: 'Raw PDF stream font & layer inspection',
        status: 'verified',
        detail: 'Clean PDF font stream. Zero hidden layers or microscopic text tags detected.',
        iconType: 'check'
      }
    ]
  },
  flagged: {
    id: 'flagged',
    name: 'Jordan Vance',
    role: 'Lead Infrastructure Architect',
    score: 78,
    verdictBadge: 'HIGH RISK · ANOMALIES DETECTED',
    summary: 'Candidate claims Kubernetes expertise with zero supporting project evidence. Hidden white-text keyword stuffing detected in PDF structure.',
    stages: [
      {
        id: 1,
        name: 'Semantic Skill Cross-Examination',
        subtitle: 'Gemini 3.5 deep evidence verification',
        status: 'contradicted',
        detail: 'Claims Kubernetes & Istio architecture mastery; zero commits or project artifacts found.',
        iconType: 'x'
      },
      {
        id: 2,
        name: 'Dual-Signal AI Text Detection',
        subtitle: 'RoBERTa + Gemini composite confidence',
        status: 'partial',
        detail: 'AI text score 72%. Synthesized phrasing detected in primary experience section.',
        iconType: 'triangle'
      },
      {
        id: 3,
        name: 'Cross-Candidate Plagiarism Detection',
        subtitle: 'Semantic embeddings cosine similarity',
        status: 'verified',
        detail: 'Unique text layout, no direct copy matches against peer candidate cohort.',
        iconType: 'check'
      },
      {
        id: 4,
        name: 'Chronological Consistency Engine',
        subtitle: 'Multi-institutional timeline validation',
        status: 'partial',
        detail: 'Overlapping full-time senior roles (2022-2024) across 3 distinct enterprises.',
        iconType: 'triangle'
      },
      {
        id: 5,
        name: 'Visual Adversarial Injection Audit',
        subtitle: 'Raw PDF stream font & layer inspection',
        status: 'flagged',
        detail: 'CRITICAL: 1,400+ hidden white-text keywords (0.5pt font) inserted in PDF footer stream.',
        iconType: 'x'
      }
    ]
  }
};
