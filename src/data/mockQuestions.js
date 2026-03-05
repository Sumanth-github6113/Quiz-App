// Fallback question bank used when the Gemini API quota is exhausted.
// Questions are keyed by lowercase topic keyword for fuzzy matching.
const mockQuestions = {
  general: [
    { q: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], answer: "Paris" },
    { q: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Earth", "Mars"], answer: "Mercury" },
    { q: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: "6" },
    { q: "What is the chemical symbol for water?", options: ["O2", "H2O", "CO2", "NaCl"], answer: "H2O" },
    { q: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"], answer: "Da Vinci" },
  ],
  science: [
    { q: "What is the speed of light in a vacuum?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "100,000 km/s"], answer: "300,000 km/s" },
    { q: "What gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: "Carbon Dioxide" },
    { q: "What is the atomic number of Carbon?", options: ["6", "8", "12", "14"], answer: "6" },
    { q: "What is Newton's first law also known as?", options: ["Law of Gravity", "Law of Inertia", "Law of Motion", "Law of Action"], answer: "Law of Inertia" },
    { q: "What organ pumps blood through the human body?", options: ["Liver", "Lungs", "Brain", "Heart"], answer: "Heart" },
  ],
  history: [
    { q: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], answer: "1945" },
    { q: "Who was the first President of the United States?", options: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"], answer: "George Washington" },
    { q: "The Roman Empire fell in which century?", options: ["3rd", "4th", "5th", "6th"], answer: "5th" },
    { q: "Which ancient wonder was located in Alexandria?", options: ["Colossus", "Lighthouse", "Hanging Gardens", "Pyramids"], answer: "Lighthouse" },
    { q: "The French Revolution began in which year?", options: ["1776", "1789", "1799", "1804"], answer: "1789" },
  ],
  math: [
    { q: "What is the value of π (pi) to two decimal places?", options: ["3.12", "3.14", "3.16", "3.18"], answer: "3.14" },
    { q: "What is the square root of 144?", options: ["11", "12", "13", "14"], answer: "12" },
    { q: "What is 15% of 200?", options: ["20", "25", "30", "35"], answer: "30" },
    { q: "How many degrees are in a right angle?", options: ["45", "90", "180", "360"], answer: "90" },
    { q: "What is 7 × 8?", options: ["54", "56", "58", "64"], answer: "56" },
  ],
  geography: [
    { q: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Nile" },
    { q: "Which country has the most natural lakes?", options: ["Russia", "USA", "Brazil", "Canada"], answer: "Canada" },
    { q: "What is the smallest country in the world?", options: ["Monaco", "Liechtenstein", "Vatican City", "San Marino"], answer: "Vatican City" },
    { q: "Which continent is the Sahara Desert located on?", options: ["Asia", "Australia", "Africa", "South America"], answer: "Africa" },
    { q: "What is the capital of Japan?", options: ["Seoul", "Beijing", "Tokyo", "Bangkok"], answer: "Tokyo" },
  ],
  technology: [
    { q: "Who co-founded Apple Inc.?", options: ["Bill Gates", "Steve Jobs", "Elon Musk", "Jeff Bezos"], answer: "Steve Jobs" },
    { q: "What does 'CPU' stand for?", options: ["Central Processing Unit", "Core Power Unit", "Computer Program Utility", "Central Program Uplink"], answer: "Central Processing Unit" },
    { q: "Which language is primarily used for web styling?", options: ["HTML", "Python", "CSS", "Java"], answer: "CSS" },
    { q: "What does 'HTTP' stand for?", options: ["HyperText Transfer Protocol", "High Transfer Text Process", "HyperText Transmission Program", "Hybrid Text Transfer Protocol"], answer: "HyperText Transfer Protocol" },
    { q: "Which company developed the Android OS?", options: ["Apple", "Microsoft", "Google", "Samsung"], answer: "Google" },
  ],
  sports: [
    { q: "How many players are on a standard soccer team?", options: ["9", "10", "11", "12"], answer: "11" },
    { q: "In which sport is the term 'love' used for zero?", options: ["Golf", "Tennis", "Badminton", "Squash"], answer: "Tennis" },
    { q: "How many rings are on the Olympic flag?", options: ["4", "5", "6", "7"], answer: "5" },
    { q: "Which country invented basketball?", options: ["USA", "Canada", "UK", "Australia"], answer: "Canada" },
    { q: "How long is a standard marathon in kilometers?", options: ["40km", "41km", "42.195km", "43km"], answer: "42.195km" },
  ],
};

/**
 * Returns 5 questions for the given topic, falling back to general if no match.
 */
export function getMockQuestions(topic = '') {
  const key = topic.toLowerCase();
  // Try to find a matching category
  for (const category of Object.keys(mockQuestions)) {
    if (key.includes(category)) {
      return mockQuestions[category];
    }
  }
  // Default to general
  return mockQuestions.general;
}
