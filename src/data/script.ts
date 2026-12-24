export const FPS = 24;
export const WIDTH = 720;
export const HEIGHT = 1280;
export const DURATION_SECONDS = 35;
export const DURATION_IN_FRAMES = FPS * DURATION_SECONDS; // 840

export interface WordCaption {
  word: string;
  startFrame: number;
  endFrame: number;
  sceneId: string;
  highlight?: 'yellow' | 'pink' | 'green' | 'red';
}

export interface SceneSegment {
  id: string;
  startFrame: number;
  endFrame: number;
  hindiText: string;
  hinglishWords: string[];
}

export const SCENE_SEGMENTS: SceneSegment[] = [
  {
    id: 'hook',
    startFrame: 0,
    endFrame: 58, // 0.0 - 2.4s
    hindiText: 'अरे भाई! गम निगल ली तो क्या होगा?',
    hinglishWords: ['Arre', 'bhai!', 'Gum', 'nigal', 'li', 'to', 'kya', 'hoga?'],
  },
  {
    id: 'mouth',
    startFrame: 58,
    endFrame: 139, // 2.4 - 5.8s
    hindiText: 'रुक जाओ, अभी सीधा अंदर चलते हैं!',
    hinglishWords: ['Ruk', 'jao,', 'abhi', 'seedha', 'andar', 'chalte', 'hain!'],
  },
  {
    id: 'throat',
    startFrame: 139,
    endFrame: 235, // 5.8 - 9.8s
    hindiText: 'ये गम गले की फिसलन भरी नली से नीचे गिरती है,',
    hinglishWords: ['Ye', 'gum', 'gale', 'ki', 'phislan', 'bhari', 'nali', 'se', 'neeche', 'girti', 'hai,'],
  },
  {
    id: 'stomach',
    startFrame: 235,
    endFrame: 355, // 9.8 - 14.8s
    hindiText: 'और सीधी तुम्हारे पेट में छपाक से कूद जाती है!',
    hinglishWords: ['aur', 'seedhi', 'tumhare', 'pet', 'mein', 'chhapaak', 'se', 'kood', 'jaati', 'hai!'],
  },
  {
    id: 'acid',
    startFrame: 355,
    endFrame: 492, // 14.8 - 20.5s
    hindiText: 'पेट का तेज़ाब इसे तोड़ने की कोशिश करता है, पर रबड़ जैसी ये गम हज़म ही नहीं होती!',
    hinglishWords: ['Pet', 'ka', 'tezaab', 'ise', 'todne', 'ki', 'koshish', 'karta', 'hai,', 'par', 'rabad', 'jaisi', 'ye', 'gum', 'hazam', 'hi', 'nahi', 'hoti!'],
  },
  {
    id: 'myth',
    startFrame: 492,
    endFrame: 588, // 20.5 - 24.5s
    hindiText: 'तो क्या ये सच में सात साल तक पेट में चिपकी रहेगी?',
    hinglishWords: ['To', 'kya', 'ye', 'sach', 'mein', '7', 'SAAL', 'tak', 'pet', 'mein', 'chipki', 'rahegi?'],
  },
  {
    id: 'reveal',
    startFrame: 588,
    endFrame: 739, // 24.5 - 30.8s
    hindiText: 'बिल्कुल नहीं दोस्त! तुम्हारा पेट इसे धकेल कर दो तीन दिन में बाहर निकाल देता है!',
    hinglishWords: ['Bilkul', 'nahi', 'dost!', 'Tumhara', 'pet', 'ise', 'dhakel', 'kar', '2-3', 'DIN', 'mein', 'baahar', 'nikaal', 'deta', 'hai!'],
  },
  {
    id: 'loop',
    startFrame: 739,
    endFrame: 840, // 30.8 - 35.0s
    hindiText: 'पर ज़्यादा मत निगलना, वरना फिर सोचते रह जाओगे...',
    hinglishWords: ['Par', 'zyaada', 'mat', 'nigalna,', 'warna', 'phir', 'sochte', 'reh', 'jaaoge...'],
  },
];

// Rapid visual camera beats every ~1 second (24 frames) to keep retention maxed out
export const BEAT_FRAMES = Array.from({ length: DURATION_SECONDS }, (_, i) => i * FPS);
