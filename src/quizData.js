export const questions = [
  {
    question: "¿Cuál es el servicio de AWS para computación en la nube?",
    answers: [
      { text: "S3", isCorrect: false },
      { text: "EC2", isCorrect: true },
      { text: "RDS", isCorrect: false },
      { text: "Lambda", isCorrect: false }
    ]
  },
  {
    question: "¿Qué servicio se usa para autenticación de usuarios?",
    answers: [
      { text: "IAM", isCorrect: false },
      { text: "Cognito", isCorrect: true },
      { text: "KMS", isCorrect: false },
      { text: "WAF", isCorrect: false }
    ]
  },
  {
    question: "¿En qué región de AWS estamos trabajando?",
    answers: [
      { text: "us-west-2", isCorrect: false },
      { text: "eu-central-1", isCorrect: false },
      { text: "us-east-1", isCorrect: true },
      { text: "sa-east-1", isCorrect: false }
    ]
  }
];
