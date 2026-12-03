export const WEIGHTS = {
  attendance: 0.20,
  previousScore: 0.30,
  assignmentScore: 0.15,
  studyHours: 0.15,
  participation: 0.20,
};

export function isPresentNumber(val) {
  return val !== null && val !== undefined && val !== '' && !Number.isNaN(Number(val));
}

export function calculatePrediction(inputs) {
  const attendance = isPresentNumber(inputs.attendance) ? Number(inputs.attendance) : 0;
  const previousScore = isPresentNumber(inputs.previousScore) ? Number(inputs.previousScore) : 0;
  const assignmentScore = isPresentNumber(inputs.assignmentScore) ? Number(inputs.assignmentScore) : 0;
  const studyHours = isPresentNumber(inputs.studyHours) ? Number(inputs.studyHours) : 0;
  const participation = isPresentNumber(inputs.participation) ? Number(inputs.participation) : 0;

  // Input completeness confidence (sum of weights for present inputs)
  let confidence = 0;
  if (isPresentNumber(inputs.attendance)) confidence += 20;
  if (isPresentNumber(inputs.previousScore)) confidence += 30;
  if (isPresentNumber(inputs.assignmentScore)) confidence += 15;
  if (isPresentNumber(inputs.studyHours)) confidence += 15;
  if (isPresentNumber(inputs.participation)) confidence += 20;

  const normalizedStudyScore = (studyHours / 24) * 100;

  const breakdown = {
    attendance: {
      label: 'Attendance Rate',
      raw: attendance,
      unit: '%',
      weightPct: 20,
      normalized: attendance,
      weightedPoints: Number((attendance * WEIGHTS.attendance).toFixed(2)),
    },
    previousScore: {
      label: 'Previous Exam Score',
      raw: previousScore,
      unit: '/ 100',
      weightPct: 30,
      normalized: previousScore,
      weightedPoints: Number((previousScore * WEIGHTS.previousScore).toFixed(2)),
    },
    assignmentScore: {
      label: 'Assignment Score',
      raw: assignmentScore,
      unit: '/ 100',
      weightPct: 15,
      normalized: assignmentScore,
      weightedPoints: Number((assignmentScore * WEIGHTS.assignmentScore).toFixed(2)),
    },
    studyHours: {
      label: 'Daily Study Hours',
      raw: studyHours,
      unit: 'hrs/day',
      weightPct: 15,
      normalized: Number(normalizedStudyScore.toFixed(2)),
      weightedPoints: Number((normalizedStudyScore * WEIGHTS.studyHours).toFixed(2)),
    },
    participation: {
      label: 'Class Participation',
      raw: participation,
      unit: '/ 100',
      weightPct: 20,
      normalized: participation,
      weightedPoints: Number((participation * WEIGHTS.participation).toFixed(2)),
    },
  };

  const rawPredicted =
    attendance * 0.20 +
    previousScore * 0.30 +
    assignmentScore * 0.15 +
    ((studyHours / 24) * 100) * 0.15 +
    participation * 0.20;

  const predictedScore = Number(Math.min(100, Math.max(0, rawPredicted)).toFixed(2));
  const roundedForBand = Math.round(predictedScore);

  const performanceLevel = getPerformanceLevel(roundedForBand);
  const riskLevel = getRiskLevel(roundedForBand);
  const recommendation = getRecommendation(riskLevel);

  return {
    predictedScore,
    performanceLevel,
    riskLevel,
    confidence,
    recommendation,
    breakdown,
  };
}

export function getPerformanceLevel(score) {
  const s = Math.round(Number(score));
  if (s >= 85) return 'Excellent';
  if (s >= 70) return 'Good';
  if (s >= 50) return 'Average';
  if (s >= 40) return 'Fair';
  return 'Poor';
}

export function getRiskLevel(score) {
  const s = Math.round(Number(score));
  if (s >= 60) return 'Low Risk';
  if (s >= 40) return 'Moderate Risk';
  return 'High Risk';
}

export function getRecommendation(riskLevel) {
  if (riskLevel === 'High Risk') {
    return {
      title: 'Immediate Intervention Required',
      action:
        'Schedule an urgent 1-on-1 academic advising session within 48 hours, enroll the student in structured peer tutoring, establish weekly attendance check-ins, and review foundational coursework gaps.',
      disclaimer:
        'Decision-Support Notice: Predictions are deterministic weighted estimates intended to guide early academic support—not guaranteed academic outcomes.',
    };
  }
  if (riskLevel === 'Moderate Risk') {
    return {
      title: 'Additional Targeted Support Recommended',
      action:
        'Assign supplemental study skills workshops, monitor upcoming assignment submissions closely, and encourage an additional 1.5–2 hours of structured daily study.',
      disclaimer:
        'Decision-Support Notice: Predictions are deterministic weighted estimates intended to guide early academic support—not guaranteed academic outcomes.',
    };
  }
  return {
    title: 'Maintain Satisfactory Performance',
    action:
      'Continue current study cadence and class engagement. Consider enrichment opportunities, peer mentorship roles, or advanced project electives.',
    disclaimer:
      'Decision-Support Notice: Predictions are deterministic weighted estimates intended to guide early academic support—not guaranteed academic outcomes.',
  };
}
