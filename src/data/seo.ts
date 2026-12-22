import type { Language } from '../types';

export type Season = 'season-1' | 'season-2';

export type SeoEntry = {
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  locale: string;
};

const SITE_URL = 'https://thecommnutiy.online/';

const SHARED_KEYWORDS: Record<Language, string[]> = {
  'zh-CN': ['思想验证区域', '思想验证区域测试', 'The Community Korean show'],
  'zh-TW': ['思想驗證區域', '思想驗證區域測試', 'The Community Korean show'],
  ko: ['더 커뮤니티', '사상검증구역', '더 커뮤니티 테스트'],
  en: ['the community korean show', 'the community test', 'korean reality show test'],
  ja: ['思想検証区域', 'ザ・コミュニティ', '韓国リアリティ番組'],
  es: ['The Community programa coreano', 'test ideológico coreano'],
  fr: ['The Community émission coréenne', 'test idéologique coréen'],
};

const SEO: Record<Season, Record<Language, SeoEntry>> = {
  'season-2': {
    'zh-CN': {
      title: '思想验证区域第二季测试｜The Community 2：看不见的手',
      h1: '思想验证区域第二季测试｜The Community 2：看不见的手',
      description: '《思想验证区域第二季》（The Community 2: Invisible Hand／더 커뮤니티2）37题非官方多语言价值观测试复刻。测出意义与实利、结构与能力、原则与结果三大倾向并生成思想图腾。',
      keywords: ['思想验证区域第二季', '思想验证区域第二季测试', '思想验证区域测试', 'The Community 2', '看不见的手', '价值观测试'],
      locale: 'zh_CN',
    },
    'zh-TW': {
      title: '思想驗證區域 The Community S2｜第二季價值觀測試',
      h1: '思想驗證區域 The Community S2｜第二季價值觀測試',
      description: '《思想驗證區域 The Community S2》（The Community 2: Invisible Hand／더 커뮤니티2）37題非官方多語言價值觀測試復刻，生成三層思想圖騰與完整結果解析。',
      keywords: ['思想驗證區域', '思想驗證區域 The Community S2', '思想驗證區域測試', '思想驗證區域第二季', 'The Community 2', '看不見的手'],
      locale: 'zh_TW',
    },
    ko: {
      title: '더 커뮤니티2 테스트｜더 커뮤니티 2: 보이지 않는 손',
      h1: '더 커뮤니티2 테스트｜더 커뮤니티 2: 보이지 않는 손',
      description: '웨이브 예능 더 커뮤니티2: 보이지 않는 손의 37문항 가치관 테스트를 다국어로 체험하세요. 의미·실리, 구조·능력, 원칙·결과 성향과 나만의 심볼을 확인하는 비공식 복각판입니다.',
      keywords: ['더 커뮤니티2', '더 커뮤니티 시즌 2', '더 커뮤니티 2 테스트', '더 커뮤니티 테스트', '더 커뮤니티 2 보이지 않는 손', '웨이브'],
      locale: 'ko_KR',
    },
    en: {
      title: 'The Community Season 2 Korean Show Test | Invisible Hand',
      h1: 'The Community Season 2 Korean Show Test | Invisible Hand',
      description: 'Take the unofficial multilingual replica of the 37-question values test from the Korean reality show The Community 2: Invisible Hand (더 커뮤니티2), with a personalized three-part ideology symbol.',
      keywords: ['the community season 2', 'the community korean show', 'the community korean show test', 'the community 2 invisible hand', 'the community eng sub', 'korean reality show'],
      locale: 'en_US',
    },
    ja: {
      title: '思想検証区域：ザ・コミュニティ｜シーズン2価値観テスト',
      h1: '思想検証区域：ザ・コミュニティ｜シーズン2価値観テスト',
      description: '韓国Wavve番組「思想検証区域：ザ・コミュニティ」シーズン2（The Community 2: Invisible Hand／더 커뮤니티2）の37問価値観テスト非公式多言語復刻版。',
      keywords: ['思想検証区域', '思想検証区域 ザ・コミュニティ', 'ザ・コミュニティ 韓国', 'The Community Season 2', '価値観テスト'],
      locale: 'ja_JP',
    },
    es: {
      title: 'The Community 2: Invisible Hand | Test ideológico coreano',
      h1: 'The Community 2: Invisible Hand | Test ideológico coreano',
      description: 'Réplica multilingüe no oficial del test de 37 preguntas de The Community 2: Invisible Hand, el reality show coreano de Wavve, con símbolo y análisis de tres dimensiones.',
      keywords: ['The Community 2 Invisible Hand', 'The Community programa coreano', 'test ideológico coreano'],
      locale: 'es_ES',
    },
    fr: {
      title: 'The Community 2: Invisible Hand | Test idéologique coréen',
      h1: 'The Community 2: Invisible Hand | Test idéologique coréen',
      description: "Réplique multilingue non officielle du test de valeurs en 37 questions de The Community 2: Invisible Hand, l'émission coréenne de Wavve, avec symbole et analyse.",
      keywords: ['The Community 2 Invisible Hand', 'The Community émission coréenne', 'test idéologique coréen'],
      locale: 'fr_FR',
    },
  },
  'season-1': {
    'zh-CN': {
      title: '思想验证区域测试｜The Community 第一季87题政治坐标',
      h1: '思想验证区域测试｜The Community 第一季87题政治坐标',
      description: '《思想验证区域：The Community》（사상검증구역: 더 커뮤니티）第一季87题非官方多语言测试复刻，从政治、性别、阶级与开放性四个维度生成思想坐标和图腾。',
      keywords: ['思想验证区域', '思想验证区域测试', '思想验证区域 The Community', 'The Community Korean show test', '政治坐标测试'],
      locale: 'zh_CN',
    },
    'zh-TW': {
      title: '思想驗證區域測試｜The Community 第一季87題政治座標',
      h1: '思想驗證區域測試｜The Community 第一季87題政治座標',
      description: '《思想驗證區域：The Community》（사상검증구역: 더 커뮤니티）第一季87題非官方多語言測試復刻，從政治、性別、階級與開放性生成思想座標與圖騰。',
      keywords: ['思想驗證區域', '思想驗證區域測試', '思想驗證區域 The Community', '政治座標測試'],
      locale: 'zh_TW',
    },
    ko: {
      title: '사상검증구역 테스트｜더 커뮤니티 시즌1 87문항',
      h1: '사상검증구역 테스트｜더 커뮤니티 시즌1 87문항',
      description: '사상검증구역: 더 커뮤니티 시즌1의 87문항 가치관 테스트 비공식 다국어 복각판. 정치·젠더·계급·개방성 좌표와 복합 심볼을 확인하세요.',
      keywords: ['사상검증구역', '사상검증 테스트', '더 커뮤니티', '더 커뮤니티 테스트', '사상검증구역 더 커뮤니티 다시보기'],
      locale: 'ko_KR',
    },
    en: {
      title: 'The Community Korean Show Test | Season 1 Political Compass',
      h1: 'The Community Korean Show Test | Season 1 Political Compass',
      description: 'Take the unofficial multilingual replica of the 87-question political compass test from the Korean reality show The Community (The Thought Verification Zone).',
      keywords: ['the community korean show', 'the community korean show test', 'the thought verification zone', 'the community season 1', 'korean political compass test'],
      locale: 'en_US',
    },
    ja: {
      title: '思想検証区域：ザ・コミュニティ｜シーズン1思想テスト',
      h1: '思想検証区域：ザ・コミュニティ｜シーズン1思想テスト',
      description: '韓国Wavve番組「思想検証区域：ザ・コミュニティ」シーズン1の87問政治・価値観テスト非公式多言語復刻版。4軸座標とシンボルを生成します。',
      keywords: ['思想検証区域', '思想検証区域 ザ・コミュニティ', 'ザ・コミュニティ 韓国', '思想テスト'],
      locale: 'ja_JP',
    },
    es: {
      title: 'The Community Korean Show | Test político de la temporada 1',
      h1: 'The Community Korean Show | Test político de la temporada 1',
      description: 'Réplica multilingüe no oficial del test político de 87 preguntas de la primera temporada del reality coreano The Community.',
      keywords: ['The Community programa coreano', 'The Thought Verification Zone', 'test político coreano'],
      locale: 'es_ES',
    },
    fr: {
      title: 'The Community Korean Show | Test politique de la saison 1',
      h1: 'The Community Korean Show | Test politique de la saison 1',
      description: "Réplique multilingue no oficial del test politique en 87 questions de la première saison de l'émission coréenne The Community.",
      keywords: ['The Community émission coréenne', 'The Thought Verification Zone', 'test politique coréen'],
      locale: 'fr_FR',
    },
  },
};

export function getSeoEntry(language: Language, season: Season): SeoEntry {
  const entry = SEO[season][language];
  return {
    ...entry,
    keywords: [...new Set([...entry.keywords, ...SHARED_KEYWORDS[language]])],
  };
}

export function getCanonicalUrl(language: Language, season: Season): string {
  const url = new URL(SITE_URL);
  if (language !== 'zh-CN') url.searchParams.set('lang', language);
  if (season !== 'season-2') url.searchParams.set('season', '1');
  return url.toString();
}

export const SUPPORTED_LANGUAGES = Object.keys(SHARED_KEYWORDS) as Language[];
