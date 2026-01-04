export interface ReflectionAnswers {
  expectation: number; // Q1
  effort: number; // Q2
  selfNeglect: number; // Q3
  externalControl: number; // Q4
  endurance: number; // Q5
  selfHonesty: number; // Q6
  emotionalImpact: number; // Q7
  acceptanceDifficulty: number; // Q8
  selfBlame: number; // Q9
  readiness: number; // Q10
}

export interface AnalysisResult {
  category: 'high' | 'medium-high' | 'medium' | 'medium-low' | 'low';
  summary: string;
  conclusion: string;
  suggestion: string;
  dimensions: {
    investmentLevel: 'tinggi' | 'sedang' | 'rendah';
    emotionalBurden: 'berat' | 'sedang' | 'ringan';
    selfCompassion: 'perlu perhatian' | 'cukup baik' | 'baik';
    readinessToHeal: 'siap' | 'dalam proses' | 'butuh waktu';
  };
}

export function analyzeReflection(answers: ReflectionAnswers): AnalysisResult {
  // Calculate dimension scores
  const investmentScore = (answers.expectation + answers.effort + answers.endurance) / 3;
  const emotionalBurdenScore = (answers.emotionalImpact + answers.acceptanceDifficulty + answers.selfNeglect) / 3;
  const selfCompassionScore = 6 - ((answers.selfBlame + (6 - answers.selfHonesty)) / 2); // Inverted for positive meaning
  const externalFactorScore = answers.externalControl;
  const readinessScore = answers.readiness;

  // Determine dimension labels
  const investmentLevel = investmentScore >= 4 ? 'tinggi' : investmentScore >= 2.5 ? 'sedang' : 'rendah';
  const emotionalBurden = emotionalBurdenScore >= 4 ? 'berat' : emotionalBurdenScore >= 2.5 ? 'sedang' : 'ringan';
  const selfCompassion = selfCompassionScore <= 2 ? 'perlu perhatian' : selfCompassionScore <= 3.5 ? 'cukup baik' : 'baik';
  const readinessToHeal = readinessScore >= 4 ? 'siap' : readinessScore >= 2.5 ? 'dalam proses' : 'butuh waktu';

  // Calculate overall score
  const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);
  const adjustedScore = totalScore - answers.readiness - answers.selfHonesty; // These are "positive" indicators

  // Determine category
  let category: AnalysisResult['category'];
  if (adjustedScore >= 35) category = 'high';
  else if (adjustedScore >= 28) category = 'medium-high';
  else if (adjustedScore >= 20) category = 'medium';
  else if (adjustedScore >= 12) category = 'medium-low';
  else category = 'low';

  // Generate personalized content
  const result = generateContent(answers, {
    investmentLevel,
    emotionalBurden,
    selfCompassion,
    readinessToHeal,
    externalFactorScore,
    category
  });

  return {
    category,
    ...result,
    dimensions: {
      investmentLevel,
      emotionalBurden,
      selfCompassion,
      readinessToHeal
    }
  };
}

interface ContentParams {
  investmentLevel: 'tinggi' | 'sedang' | 'rendah';
  emotionalBurden: 'berat' | 'sedang' | 'ringan';
  selfCompassion: 'perlu perhatian' | 'cukup baik' | 'baik';
  readinessToHeal: 'siap' | 'dalam proses' | 'butuh waktu';
  externalFactorScore: number;
  category: AnalysisResult['category'];
}

function generateContent(answers: ReflectionAnswers, params: ContentParams): Pick<AnalysisResult, 'summary' | 'conclusion' | 'suggestion'> {
  const { investmentLevel, emotionalBurden, selfCompassion, readinessToHeal, externalFactorScore } = params;

  // Build summary based on key patterns
  let summary = '';
  
  if (investmentLevel === 'tinggi' && emotionalBurden === 'berat') {
    summary = 'kamu telah memberikan banyak hal dalam situasi ini—harapan, usaha, waktu, bahkan bagian dari dirimu. beban emosional yang kamu rasakan sekarang adalah cerminan dari betapa pentingnya hal ini bagimu.';
  } else if (investmentLevel === 'tinggi' && emotionalBurden === 'sedang') {
    summary = 'ada investasi besar yang telah kamu berikan, meskipun dampak emosionalnya belum sepenuhnya terasa berat. ini menunjukkan ada kekuatan dalam dirimu untuk tetap berdiri.';
  } else if (investmentLevel === 'sedang' && emotionalBurden === 'berat') {
    summary = 'meskipun usaha yang diberikan tidak terlalu besar, dampak emosional yang kamu rasakan cukup dalam. kadang, bukan tentang seberapa banyak yang diberikan, tapi seberapa berarti hal itu untukmu.';
  } else if (investmentLevel === 'sedang') {
    summary = 'kamu berada di tengah—ada harapan dan usaha yang diberikan, namun tidak sampai menghabiskan seluruh energimu. ini adalah posisi yang masih bisa ditata ulang dengan lebih tenang.';
  } else {
    summary = 'refleksi ini menunjukkan bahwa situasi ini belum terlalu dalam menyentuh bagian inti dari dirimu. ini bisa menjadi kesempatan untuk belajar tanpa beban yang terlalu berat.';
  }

  // Build conclusion based on patterns
  let conclusion = 'dari hasil penilaian yang dilakukan, ';

  if (externalFactorScore >= 4) {
    conclusion += 'terlihat bahwa sebagian besar dari situasi ini memang berada di luar kendalimu. ';
  } else if (externalFactorScore >= 2.5) {
    conclusion += 'terlihat ada campuran antara hal yang bisa dan tidak bisa kamu kendalikan. ';
  } else {
    conclusion += 'terlihat bahwa banyak aspek dari situasi ini sebenarnya masih dalam jangkauanmu. ';
  }

  if (answers.expectation >= 4 && answers.effort >= 4) {
    conclusion += 'kekecewaan ini muncul karena adanya harapan yang tumbuh secara tulus dan usaha yang diberikan dengan sepenuh hati, namun tidak sepenuhnya berbalas seperti yang diharapkan. ';
  } else if (answers.selfNeglect >= 4) {
    conclusion += 'selama proses ini, kamu mungkin terlalu sering menyampingkan perasaanmu sendiri demi menjaga keadaan tetap baik. itu adalah bentuk pengorbanan yang tidak mudah. ';
  }

  if (answers.selfBlame >= 4) {
    conclusion += 'perasaan menyalahkan diri sendiri yang muncul adalah hal yang manusiawi, meskipun mungkin tidak semuanya adalah tanggung jawabmu. ';
  }

  conclusion += 'perasaan lelah dan kecewa adalah hal yang wajar ketika sudah mencoba namun hasilnya tidak berada dalam kendali diri sendiri.';

  // Build suggestion based on readiness and self-compassion
  let suggestion = '';

  if (readinessToHeal === 'siap') {
    suggestion = 'kamu sudah menunjukkan kesiapan untuk melangkah maju. yang perlu dilakukan sekarang adalah memberi dirimu izin untuk benar-benar melepaskan, tanpa harus melupakan pelajaran yang sudah didapat. ';
  } else if (readinessToHeal === 'dalam proses') {
    suggestion = 'proses penerimaan membutuhkan waktu, dan itu tidak apa-apa. tidak ada yang memaksamu untuk segera pulih. biarkan dirimu merasakan apa yang perlu dirasakan, sedikit demi sedikit. ';
  } else {
    suggestion = 'mungkin saat ini rasanya masih sulit untuk membayangkan langkah selanjutnya. tidak apa-apa untuk berhenti sejenak dan memberi ruang bagi dirimu untuk sekadar bernafas. ';
  }

  if (selfCompassion === 'perlu perhatian') {
    suggestion += 'satu hal yang penting: belajarlah untuk lebih lembut pada diri sendiri. kamu sudah berusaha, dan itu layak dihargai—termasuk oleh dirimu sendiri. ';
  } else if (selfCompassion === 'cukup baik') {
    suggestion += 'teruslah menjaga hubungan yang sehat dengan dirimu sendiri. kesadaran yang kamu miliki adalah modal untuk penyembuhan. ';
  }

  suggestion += 'ke depan, penting untuk menata kembali harapan agar tidak selalu menggantungkan kebahagiaan pada sesuatu yang belum pasti.';

  return { summary, conclusion, suggestion };
}

export const questions = [
  {
    id: 1,
    key: 'expectation' as keyof ReflectionAnswers,
    text: 'seberapa besar harapan yang kamu bangun terhadap hal ini sejak awal?'
  },
  {
    id: 2,
    key: 'effort' as keyof ReflectionAnswers,
    text: 'seberapa banyak usaha dan perhatian yang sudah kamu berikan selama prosesnya?'
  },
  {
    id: 3,
    key: 'selfNeglect' as keyof ReflectionAnswers,
    text: 'seberapa sering kamu mengabaikan perasaanmu sendiri demi menjaga keadaan tetap baik?'
  },
  {
    id: 4,
    key: 'externalControl' as keyof ReflectionAnswers,
    text: 'seberapa besar bagian dari situasi ini yang sebenarnya berada di luar kendalimu?'
  },
  {
    id: 5,
    key: 'endurance' as keyof ReflectionAnswers,
    text: 'seberapa lama kamu bertahan meskipun sudah mulai merasa lelah atau ragu?'
  },
  {
    id: 6,
    key: 'selfHonesty' as keyof ReflectionAnswers,
    text: 'seberapa jujur kamu terhadap dirimu sendiri tentang apa yang kamu harapkan?'
  },
  {
    id: 7,
    key: 'emotionalImpact' as keyof ReflectionAnswers,
    text: 'seberapa besar dampak kejadian ini terhadap perasaan dan pikiranmu saat ini?'
  },
  {
    id: 8,
    key: 'acceptanceDifficulty' as keyof ReflectionAnswers,
    text: 'seberapa sulit bagimu untuk menerima hasil yang tidak sesuai dengan harapan?'
  },
  {
    id: 9,
    key: 'selfBlame' as keyof ReflectionAnswers,
    text: 'seberapa sering kamu menyalahkan diri sendiri atas sesuatu yang bukan sepenuhnya salahmu?'
  },
  {
    id: 10,
    key: 'readiness' as keyof ReflectionAnswers,
    text: 'seberapa siap kamu untuk melepaskan dan melanjutkan langkah ke depan dengan lebih tenang?'
  }
];
