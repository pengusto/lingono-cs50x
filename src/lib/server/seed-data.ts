export const seedDecks = [
  {
    title: 'Basic Vocabulary',
    description: 'Common kana words for first review sessions.',
    accentColor: '#2f8f68',
    cards: [
      {
        category: 'vocabulary',
        prompt: 'ねこ',
        answer: 'cat',
        hint: 'animal',
        example: 'ねこがいます。',
        accepted: ['a cat']
      },
      {
        category: 'vocabulary',
        prompt: 'いぬ',
        answer: 'dog',
        hint: 'animal',
        example: 'いぬはかわいいです。',
        accepted: ['a dog']
      },
      {
        category: 'vocabulary',
        prompt: 'みず',
        answer: 'water',
        hint: 'drink',
        example: 'みずをください。',
        accepted: []
      },
      {
        category: 'vocabulary',
        prompt: 'ほん',
        answer: 'book',
        hint: 'read this',
        example: 'ほんをよみます。',
        accepted: ['a book']
      }
    ]
  },
  {
    title: 'Useful Phrases',
    description: 'Short expressions for everyday conversations.',
    accentColor: '#cf4f6f',
    cards: [
      {
        category: 'phrase',
        prompt: 'こんにちは',
        answer: 'hello',
        hint: 'greeting',
        example: 'こんにちは、げんきですか。',
        accepted: ['hi', 'good afternoon']
      },
      {
        category: 'phrase',
        prompt: 'ありがとう',
        answer: 'thank you',
        hint: 'gratitude',
        example: 'ありがとう、たすかりました。',
        accepted: ['thanks']
      },
      {
        category: 'phrase',
        prompt: 'すみません',
        answer: 'excuse me',
        hint: 'polite attention or apology',
        example: 'すみません、えきはどこですか。',
        accepted: ['sorry']
      },
      {
        category: 'phrase',
        prompt: 'おはよう',
        answer: 'good morning',
        hint: 'morning greeting',
        example: 'おはよう、よくねましたか。',
        accepted: ['morning']
      }
    ]
  },
  {
    title: 'Irregular Verbs',
    description: 'High-value Japanese verbs with common English meanings.',
    accentColor: '#2877b9',
    cards: [
      {
        category: 'verb',
        prompt: 'する',
        answer: 'to do',
        hint: 'action verb',
        example: 'べんきょうをする。',
        accepted: ['do']
      },
      {
        category: 'verb',
        prompt: 'くる',
        answer: 'to come',
        hint: 'movement toward speaker',
        example: 'ともだちがくる。',
        accepted: ['come']
      },
      {
        category: 'verb',
        prompt: 'いく',
        answer: 'to go',
        hint: 'movement away',
        example: 'がっこうにいく。',
        accepted: ['go']
      },
      {
        category: 'verb',
        prompt: 'ある',
        answer: 'to exist',
        hint: 'for things',
        example: 'つくえがあります。',
        accepted: ['exist', 'there is']
      }
    ]
  }
];
