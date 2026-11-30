export interface PictureOption {
  id: string
  label: string
  imageUrl: string
  isCorrect: boolean
}

export interface PictureQuestion {
  id: number
  question: string
  targetName: string
  options: PictureOption[]
  encouragement: string
}

export const PICTURE_QUESTIONS: PictureQuestion[] = [
  {
    id: 1,
    question: "Which picture shows a Fresh Red Apple?",
    targetName: "Fresh Red Apple",
    options: [
      { id: "apple", label: "Red Apple", imageUrl: "/images/games/apple.svg", isCorrect: true },
      { id: "coffee", label: "Cup of Coffee", imageUrl: "/images/games/coffee.svg", isCorrect: false },
      { id: "cat", label: "Friendly Cat", imageUrl: "/images/games/cat.svg", isCorrect: false },
      { id: "banana", label: "Ripe Banana", imageUrl: "/images/games/banana.svg", isCorrect: false },
    ],
    encouragement: "Wonderful! You found the crisp, sweet red apple.",
  },
  {
    id: 2,
    question: "Which picture shows a Friendly Cat?",
    targetName: "Friendly Cat",
    options: [
      { id: "bird", label: "Singing Bird", imageUrl: "/images/games/bird.svg", isCorrect: false },
      { id: "cat", label: "Friendly Cat", imageUrl: "/images/games/cat.svg", isCorrect: true },
      { id: "flower", label: "Pink Flower", imageUrl: "/images/games/flower.svg", isCorrect: false },
      { id: "tree", label: "Pine Tree", imageUrl: "/images/games/tree.svg", isCorrect: false },
    ],
    encouragement: "Great job! That gentle orange kitten is happy to see you.",
  },
  {
    id: 3,
    question: "Which picture shows a Warm Cup of Coffee?",
    targetName: "Warm Cup of Coffee",
    options: [
      { id: "teapot", label: "Classic Teapot", imageUrl: "/images/games/teapot.svg", isCorrect: false },
      { id: "banana", label: "Ripe Banana", imageUrl: "/images/games/banana.svg", isCorrect: false },
      { id: "coffee", label: "Cup of Coffee", imageUrl: "/images/games/coffee.svg", isCorrect: true },
      { id: "apple", label: "Red Apple", imageUrl: "/images/games/apple.svg", isCorrect: false },
    ],
    encouragement: "Excellent! A warm cup of coffee is so comforting in the morning.",
  },
  {
    id: 4,
    question: "Which picture shows a Singing Bird?",
    targetName: "Singing Bird",
    options: [
      { id: "flower", label: "Pink Flower", imageUrl: "/images/games/flower.svg", isCorrect: false },
      { id: "bird", label: "Singing Bird", imageUrl: "/images/games/bird.svg", isCorrect: true },
      { id: "sun", label: "Bright Sun", imageUrl: "/images/games/sun.svg", isCorrect: false },
      { id: "cat", label: "Friendly Cat", imageUrl: "/images/games/cat.svg", isCorrect: false },
    ],
    encouragement: "Spot on! That little blue songbird is perched peacefully on a branch.",
  },
  {
    id: 5,
    question: "Which picture shows a Bright Sun?",
    targetName: "Bright Sun",
    options: [
      { id: "tree", label: "Pine Tree", imageUrl: "/images/games/tree.svg", isCorrect: false },
      { id: "apple", label: "Red Apple", imageUrl: "/images/games/apple.svg", isCorrect: false },
      { id: "sun", label: "Bright Sun", imageUrl: "/images/games/sun.svg", isCorrect: true },
      { id: "banana", label: "Ripe Banana", imageUrl: "/images/games/banana.svg", isCorrect: false },
    ],
    encouragement: "Splendid! The smiling sun brings warmth and bright light to the day.",
  },
  {
    id: 6,
    question: "Which picture shows a Pink Garden Flower?",
    targetName: "Pink Garden Flower",
    options: [
      { id: "flower", label: "Pink Flower", imageUrl: "/images/games/flower.svg", isCorrect: true },
      { id: "coffee", label: "Cup of Coffee", imageUrl: "/images/games/coffee.svg", isCorrect: false },
      { id: "tree", label: "Pine Tree", imageUrl: "/images/games/tree.svg", isCorrect: false },
      { id: "bird", label: "Singing Bird", imageUrl: "/images/games/bird.svg", isCorrect: false },
    ],
    encouragement: "Beautiful! You found the fresh blossoming pink flower.",
  },
  {
    id: 7,
    question: "Which picture shows a Ripe Banana?",
    targetName: "Ripe Banana",
    options: [
      { id: "apple", label: "Red Apple", imageUrl: "/images/games/apple.svg", isCorrect: false },
      { id: "banana", label: "Ripe Banana", imageUrl: "/images/games/banana.svg", isCorrect: true },
      { id: "teapot", label: "Classic Teapot", imageUrl: "/images/games/teapot.svg", isCorrect: false },
      { id: "sun", label: "Bright Sun", imageUrl: "/images/games/sun.svg", isCorrect: false },
    ],
    encouragement: "Well done! That delicious yellow banana is ready to enjoy.",
  },
  {
    id: 8,
    question: "Which picture shows a Green Pine Tree?",
    targetName: "Green Pine Tree",
    options: [
      { id: "cat", label: "Friendly Cat", imageUrl: "/images/games/cat.svg", isCorrect: false },
      { id: "bird", label: "Singing Bird", imageUrl: "/images/games/bird.svg", isCorrect: false },
      { id: "tree", label: "Pine Tree", imageUrl: "/images/games/tree.svg", isCorrect: true },
      { id: "flower", label: "Pink Flower", imageUrl: "/images/games/flower.svg", isCorrect: false },
    ],
    encouragement: "Terrific! The sturdy evergreen tree stands tall in the forest.",
  },
]

export interface SequenceQuestion {
  id: number
  category: "Simple counting" | "Skip counting" | "Increasing patterns" | "Decreasing patterns" | "Simple alternating patterns"
  sequence: string
  prompt: string
  options: number[]
  correctAnswer: number
  explanation: string
}

export const SEQUENCE_BANK: SequenceQuestion[] = [
  // A. Simple counting (1 to 6)
  {
    id: 1,
    category: "Simple counting",
    sequence: "1,  2,  3,  4,  [ ? ]",
    prompt: "What number comes next when counting forward?",
    options: [5, 6, 4],
    correctAnswer: 5,
    explanation: "Counting forward one by one: 1, 2, 3, 4, then comes 5.",
  },
  {
    id: 2,
    category: "Simple counting",
    sequence: "5,  6,  7,  8,  [ ? ]",
    prompt: "What number comes next when counting up?",
    options: [9, 10, 8],
    correctAnswer: 9,
    explanation: "Counting up: 5, 6, 7, 8, the next number is 9.",
  },
  {
    id: 3,
    category: "Simple counting",
    sequence: "10,  11,  12,  13,  [ ? ]",
    prompt: "What number comes next after 13?",
    options: [14, 15, 12],
    correctAnswer: 14,
    explanation: "Counting one step higher: 10, 11, 12, 13, 14.",
  },
  {
    id: 4,
    category: "Simple counting",
    sequence: "21,  22,  23,  24,  [ ? ]",
    prompt: "What number continues this counting sequence?",
    options: [25, 26, 23],
    correctAnswer: 25,
    explanation: "Following the order: 21, 22, 23, 24, next is 25.",
  },
  {
    id: 5,
    category: "Simple counting",
    sequence: "7,  8,  9,  10,  [ ? ]",
    prompt: "What number comes right after 10?",
    options: [11, 12, 10],
    correctAnswer: 11,
    explanation: "Adding one: 7, 8, 9, 10, then 11.",
  },
  {
    id: 6,
    category: "Simple counting",
    sequence: "15,  16,  17,  18,  [ ? ]",
    prompt: "What number follows 18?",
    options: [19, 20, 17],
    correctAnswer: 19,
    explanation: "Counting forward: 15, 16, 17, 18, 19.",
  },

  // B. Skip counting (7 to 14)
  {
    id: 7,
    category: "Skip counting",
    sequence: "2,  4,  6,  [ ? ]",
    prompt: "Skip counting by 2s: What number comes next?",
    options: [7, 8, 10],
    correctAnswer: 8,
    explanation: "Counting by 2s: 2, 4, 6, next is 8.",
  },
  {
    id: 8,
    category: "Skip counting",
    sequence: "4,  6,  8,  [ ? ]",
    prompt: "Adding 2 each time: What number is next?",
    options: [9, 10, 12],
    correctAnswer: 10,
    explanation: "Counting by 2s: 4, 6, 8, next is 10.",
  },
  {
    id: 9,
    category: "Skip counting",
    sequence: "10,  12,  14,  [ ? ]",
    prompt: "Skip counting by 2s: What number comes next?",
    options: [15, 16, 18],
    correctAnswer: 16,
    explanation: "Continuing by 2s: 10, 12, 14, next is 16.",
  },
  {
    id: 10,
    category: "Skip counting",
    sequence: "5,  10,  15,  [ ? ]",
    prompt: "Counting by 5s: What number comes next?",
    options: [18, 20, 25],
    correctAnswer: 20,
    explanation: "Counting by 5s: 5, 10, 15, next is 20.",
  },
  {
    id: 11,
    category: "Skip counting",
    sequence: "15,  20,  25,  [ ? ]",
    prompt: "Counting by 5s: What number follows 25?",
    options: [28, 30, 35],
    correctAnswer: 30,
    explanation: "Adding 5 each step: 15, 20, 25, then 30.",
  },
  {
    id: 12,
    category: "Skip counting",
    sequence: "10,  20,  30,  [ ? ]",
    prompt: "Counting by tens: 10, 20, 30, what comes next?",
    options: [35, 40, 50],
    correctAnswer: 40,
    explanation: "Counting by tens: 10, 20, 30, then 40.",
  },
  {
    id: 13,
    category: "Skip counting",
    sequence: "30,  40,  50,  [ ? ]",
    prompt: "Counting up by 10s: What comes after 50?",
    options: [55, 60, 70],
    correctAnswer: 60,
    explanation: "Adding 10: 30, 40, 50, next is 60.",
  },
  {
    id: 14,
    category: "Skip counting",
    sequence: "50,  60,  70,  [ ? ]",
    prompt: "Counting by tens: What comes after 70?",
    options: [75, 80, 90],
    correctAnswer: 80,
    explanation: "Counting by 10s: 50, 60, 70, next is 80.",
  },

  // C. Increasing patterns (15 to 20)
  {
    id: 15,
    category: "Increasing patterns",
    sequence: "1,  3,  5,  [ ? ]",
    prompt: "Notice the odd numbers: What comes after 5?",
    options: [6, 7, 8],
    correctAnswer: 7,
    explanation: "Skipping by 2s starting from 1: 1, 3, 5, next is 7.",
  },
  {
    id: 16,
    category: "Increasing patterns",
    sequence: "3,  5,  7,  [ ? ]",
    prompt: "Adding 2 each step: What comes next?",
    options: [8, 9, 10],
    correctAnswer: 9,
    explanation: "Following odd numbers: 3, 5, 7, next is 9.",
  },
  {
    id: 17,
    category: "Increasing patterns",
    sequence: "2,  5,  8,  [ ? ]",
    prompt: "Adding 3 each time: What number is next?",
    options: [10, 11, 12],
    correctAnswer: 11,
    explanation: "Adding 3 to 8 gives 11.",
  },
  {
    id: 18,
    category: "Increasing patterns",
    sequence: "1,  4,  7,  [ ? ]",
    prompt: "Adding 3 each step: What comes after 7?",
    options: [9, 10, 11],
    correctAnswer: 10,
    explanation: "Adding 3 to 7 gives 10.",
  },
  {
    id: 19,
    category: "Increasing patterns",
    sequence: "10,  15,  20,  [ ? ]",
    prompt: "Adding 5 each time: What comes next?",
    options: [22, 25, 30],
    correctAnswer: 25,
    explanation: "Adding 5 to 20 gives 25.",
  },
  {
    id: 20,
    category: "Increasing patterns",
    sequence: "100,  200,  300,  [ ? ]",
    prompt: "Counting by hundreds: What comes after 300?",
    options: [350, 400, 500],
    correctAnswer: 400,
    explanation: "Counting by 100s: 100, 200, 300, then 400.",
  },

  // D. Decreasing patterns (21 to 26)
  {
    id: 21,
    category: "Decreasing patterns",
    sequence: "10,  9,  8,  [ ? ]",
    prompt: "Counting backwards by ones: What comes next?",
    options: [6, 7, 9],
    correctAnswer: 7,
    explanation: "Counting down: 10, 9, 8, the next is 7.",
  },
  {
    id: 22,
    category: "Decreasing patterns",
    sequence: "5,  4,  3,  [ ? ]",
    prompt: "Stepping down: What comes next after 3?",
    options: [1, 2, 4],
    correctAnswer: 2,
    explanation: "Counting down: 5, 4, 3, next is 2.",
  },
  {
    id: 23,
    category: "Decreasing patterns",
    sequence: "20,  18,  16,  [ ? ]",
    prompt: "Counting down by 2s: What comes after 16?",
    options: [13, 14, 15],
    correctAnswer: 14,
    explanation: "Subtracting 2: 20, 18, 16, next is 14.",
  },
  {
    id: 24,
    category: "Decreasing patterns",
    sequence: "30,  25,  20,  [ ? ]",
    prompt: "Counting backwards by 5s: What comes next?",
    options: [10, 15, 18],
    correctAnswer: 15,
    explanation: "Taking away 5 each step: 30, 25, 20, next is 15.",
  },
  {
    id: 25,
    category: "Decreasing patterns",
    sequence: "50,  40,  30,  [ ? ]",
    prompt: "Counting down by tens: What comes next?",
    options: [15, 20, 25],
    correctAnswer: 20,
    explanation: "Counting down by 10s: 50, 40, 30, next is 20.",
  },
  {
    id: 26,
    category: "Decreasing patterns",
    sequence: "15,  14,  13,  [ ? ]",
    prompt: "Stepping backwards: What comes right before 13?",
    options: [11, 12, 14],
    correctAnswer: 12,
    explanation: "Counting down: 15, 14, 13, next is 12.",
  },

  // E. Simple alternating patterns (27 to 32)
  {
    id: 27,
    category: "Simple alternating patterns",
    sequence: "1,  2,  1,  2,  [ ? ]",
    prompt: "Notice the rhythm 1, 2, 1, 2: What number repeats?",
    options: [1, 2, 3],
    correctAnswer: 1,
    explanation: "The pattern alternates between 1 and 2, so next is 1.",
  },
  {
    id: 28,
    category: "Simple alternating patterns",
    sequence: "2,  4,  2,  4,  [ ? ]",
    prompt: "The pattern goes 2, 4, 2, 4: What comes next?",
    options: [2, 4, 6],
    correctAnswer: 2,
    explanation: "The pattern alternates between 2 and 4, so next is 2.",
  },
  {
    id: 29,
    category: "Simple alternating patterns",
    sequence: "5,  10,  5,  10,  [ ? ]",
    prompt: "Alternating pattern: 5, 10, 5, 10: What comes next?",
    options: [5, 10, 15],
    correctAnswer: 5,
    explanation: "The numbers switch back and forth between 5 and 10, so next is 5.",
  },
  {
    id: 30,
    category: "Simple alternating patterns",
    sequence: "3,  6,  3,  6,  [ ? ]",
    prompt: "Look at the gentle rhythm: 3, 6, 3, 6, what comes next?",
    options: [3, 6, 9],
    correctAnswer: 3,
    explanation: "After 6 in this alternating rhythm, we return to 3.",
  },
  {
    id: 31,
    category: "Simple alternating patterns",
    sequence: "8,  9,  8,  9,  [ ? ]",
    prompt: "Alternating rhythm: 8, 9, 8, 9: What is next?",
    options: [7, 8, 9],
    correctAnswer: 8,
    explanation: "Alternating back to 8.",
  },
  {
    id: 32,
    category: "Simple alternating patterns",
    sequence: "10,  20,  10,  20,  [ ? ]",
    prompt: "Alternating pattern: 10, 20, 10, 20: What is next?",
    options: [10, 20, 30],
    correctAnswer: 10,
    explanation: "Following the alternating rhythm, we return to 10.",
  },
]
