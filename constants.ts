
import { Puzzle } from './types';

export const PUZZLES: Puzzle[] = [
  {
    id: 'logo',
    name: 'フォーリングス',
    imageUrl: 'https://images.unsplash.com/photo-1617469722003-9042853248c8?q=80&w=1920&h=1920&fit=crop',
    gridSize: 3,
    history: {
      title: 'The Four Rings',
      description: 'アウディの「フォーリングス」エンブレムは、1932年に合併した4つの自動車メーカー（アウディ、DKW、ホルヒ、ヴァンダラー）の団結を象徴しています。各リングが1つの会社を表し、その強固な結びつきが今日のブランドの基盤となっています。',
    },
  },
  {
    id: 'grille',
    name: 'シングルフレームグリル',
    imageUrl: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=1920&h=1280&fit=crop',
    gridSize: 4,
    history: {
      title: 'Singleframe Grille',
      description: '2000年代初頭に導入されたシングルフレームグリルは、アウディの顔として瞬時に認識されるデザインアイコンです。力強さと洗練性を両立させ、その後のモデルにも受け継がれる革新的なデザインでした。',
    },
  },
  {
    id: 'headlights',
    name: 'LEDヘッドライト',
    imageUrl: 'https://images.unsplash.com/photo-1541348263662-e349232b389b?q=80&w=1920&h=1280&fit=crop',
    gridSize: 4,
    history: {
      title: 'LED Headlights',
      description: 'アウディは、自動車業界で初めてフルLEDヘッドライトを量産車に採用したパイオニアです。昼光に近い色温度で夜間の視認性を高めるだけでなく、独特の「ライトシグネチャー」によって、昼夜を問わずアウディの存在感を際立たせています。',
    },
  },
];

export const TIME_LIMIT_SECONDS = 60;
