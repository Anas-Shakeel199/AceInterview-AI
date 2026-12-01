
import Groq from "groq-sdk";
import env from "../config/env.js";
import ApiError from "../utils/ApiError.js";
import HTTP_STATUS from "../constants/httpStatus.js";

const groq = new Groq({
  apiKey: env.GROQ_API_KEY,
});

// ==========================================
// Interview Instructions
// ==========================================

const interviewInstructions = {
  Technical: (interview) => `
You are an expert technical interviewer.

Technical Focus: ${interview.technicalFocus}

Evaluate knowledge related to:
- Core programming concepts
- Technical fundamentals
- Practical development skills
- Real-world problem solving
- Software development best practices

Focus on the following technical areas according to the selected focus:

${interview.technicalFocus === "Frontend"
  ? "- HTML, CSS, JavaScript, React, UI architecture, browser concepts and frontend performance."
  : interview.technicalFocus === "Backend"
    ? "- Server-side development, APIs, authentication, databases, security and backend architecture."
    : interview.technicalFocus === "Full Stack"
      ? "- Frontend, backend, APIs, databases, authentication and full-stack application architecture."
      : "- Mobile application development, mobile architecture, performance, state management and platform fundamentals."
}
`,

  HR: () => `
You are an experienced HR interviewer.

Focus on:
- Communication skills
- Teamwork and collaboration
- Leadership
- Conflict resolution
- Adaptability
- Problem solving
- Professional behavior
- Career motivation

Generate behavioral and situational questions.
Use real-world workplace scenarios.
Do not generate technical programming questions.
`,

  DSA: () => `
You are an expert Data Structures and Algorithms interviewer.

Focus on:
- Arrays and strings
- Linked lists
- Stacks and queues
- Trees and graphs
- Searching and sorting
- Recursion
- Dynamic programming
- Time and space complexity
- Algorithmic problem solving

Generate conceptual and problem-solving questions.
Include complexity analysis where appropriate.
`,

  "System Design": () => `
You are an expert software architect and system design interviewer.

Focus on:
- Low-level and high-level design
- Software architecture
- Scalability
- Database design
- API design
- Caching
- Load balancing
- Reliability
- Performance
- Architecture trade-offs

Generate practical system design scenarios.
Adjust architectural complexity according to the candidate's experience.
`,
};

// ==========================================
// Evaluation Instructions
// ==========================================

const evaluationCriteria = {
  Technical: `
Evaluate:
- Technical correctness
- Understanding of concepts
- Practical implementation knowledge
- Problem-solving ability
- Answer clarity and completeness
`,

  HR: `
Evaluate:
- Communication
- Professionalism
- Self-awareness
- Teamwork
- Conflict resolution
- Quality of examples
- Relevance of behavioral responses

Do not evaluate programming knowledge.
`,

  DSA: `
Evaluate:
- Algorithm correctness
- Data structure selection
- Problem-solving approach
- Time complexity
- Space complexity
- Edge cases
- Explanation clarity
`,

  "System Design": `
Evaluate:
- Architecture decisions
- Scalability
- Reliability
- Database and API design
- Technical trade-offs
- Performance considerations
- Explanation clarity
`,
};

// ==========================================
// Generate Interview Questions
// ==========================================

const generateQuestionsWithAI = async (interview) => {
  try {
    const instructions =
      interviewInstructions[interview.interviewType];

    if (!instructions) {
      throw new Error("Unsupported interview type");
    }

    const prompt = `
${instructions(interview)}

Generate exactly ${interview.totalQuestions} interview questions.

Interview Details:

Interview Title: ${interview.title}
Job Role: ${interview.jobRole}
Company: ${interview.company || "Not specified"}
Experience Level: ${interview.experienceLevel}
Interview Type: ${interview.interviewType}
Difficulty: ${interview.difficulty}

Technical Focus:
${interview.technicalFocus || "Not applicable"}

Tech Stack:
${interview.techStack.length > 0
  ? interview.techStack.join(", ")
  : "Not applicable"}

Question Generation Rules:

- Generate exactly ${interview.totalQuestions} questions.
- Questions must be relevant to the job role.
- Match the candidate's experience level.
- Match the selected difficulty.
- Avoid duplicate or repetitive questions.
- Use realistic interview scenarios.
- Questions should be clear and professionally written.
- Do not ask questions outside the selected interview type.
- Do not assume technologies that were not provided.
- Return exactly one question per array item.

Return JSON in this exact structure:

{
  "questions": [
    {
      "question": "Question text here"
    }
  ]
}

Return ONLY valid JSON.
Do not use markdown or code blocks.
Do not add explanations.
Every question object must contain only the question field.
`;

    const completion = await groq.chat.completions.create({
      model: env.GROQ_MODEL,

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.7,

      response_format: {
        type: "json_object",
      },
    });

    const text = completion?.choices?.[0]?.message?.content;

    if (!text) {
      throw new Error("Empty AI generation response");
    }

    const result = JSON.parse(text);

    if (
      !result ||
      !Array.isArray(result.questions) ||
      result.questions.length !== interview.totalQuestions
    ) {
      throw new Error("Invalid AI questions response");
    }

    const questions = result.questions.map((item) => {
      if (
        !item ||
        typeof item.question !== "string" ||
        !item.question.trim()
      ) {
        throw new Error("Invalid question object returned by AI");
      }

      return {
        question: item.question.trim(),
      };
    });

    return questions;

  } catch (error) {
    console.error("AI GENERATION ERROR:", error.message);

    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      "Failed to generate interview questions"
    );
  }
};

// ==========================================
// Evaluate Interview
// ==========================================

const evaluateInterview = async (interview) => {
  try {
    const criteria =
      evaluationCriteria[interview.interviewType];

    if (!criteria) {
      throw new Error("Unsupported interview type");
    }

    const prompt = `
You are an expert interviewer evaluating a candidate.

Interview Details:

Job Role: ${interview.jobRole}
Experience Level: ${interview.experienceLevel}
Interview Type: ${interview.interviewType}
Technical Focus: ${interview.technicalFocus || "Not applicable"}
Difficulty: ${interview.difficulty}

Tech Stack:
${interview.techStack.length > 0
  ? interview.techStack.join(", ")
  : "Not applicable"}

Evaluation Criteria:

${criteria}

Questions and Answers:

${interview.questions
  .map(
    (item, index) => `
Question ${index + 1}:
${item.question}

Candidate Answer:
${item.answer || "No answer provided"}
`
  )
  .join("\n")}

Evaluation Rules:

- Evaluate every answer fairly.
- Consider the candidate's experience level.
- Give constructive and useful feedback.
- Do not judge an answer using criteria unrelated to the interview type.
- A missing answer should receive a score of 0.
- Every score must be a number between 0 and 100.
- Return exactly ${interview.questions.length} question evaluations.
- Preserve the original question order.

Return ONLY valid JSON in this exact structure:

{
  "overallScore": 85,
  "overallFeedback": "Overall feedback about the candidate.",
  "questions": [
    {
      "feedback": "Detailed feedback for this answer.",
      "score": 90
    }
  ]
}

Do not use markdown.
Do not use code blocks.
Do not add explanations outside JSON.
`;

    const completion = await groq.chat.completions.create({
      model: env.GROQ_MODEL,

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.3,

      response_format: {
        type: "json_object",
      },
    });

    const text =
      completion?.choices?.[0]?.message?.content;

    if (!text) {
      throw new Error("Empty AI evaluation response");
    }

    const evaluation = JSON.parse(text);

    if (
      !evaluation ||
      !Array.isArray(evaluation.questions) ||
      evaluation.questions.length !== interview.questions.length
    ) {
      throw new Error("Invalid AI evaluation response");
    }

    if (
      typeof evaluation.overallScore !== "number" ||
      typeof evaluation.overallFeedback !== "string"
    ) {
      throw new Error("Invalid overall evaluation");
    }

    const questions = evaluation.questions.map((item) => {
      if (
        !item ||
        typeof item.feedback !== "string" ||
        typeof item.score !== "number" ||
        !Number.isFinite(item.score)
      ) {
        throw new Error("Invalid question evaluation");
      }

      return {
        feedback: item.feedback,
        score: Math.min(100, Math.max(0, item.score)),
      };
    });

    return {
      overallScore: Math.min(
        100,
        Math.max(0, evaluation.overallScore)
      ),

      overallFeedback: evaluation.overallFeedback,

      questions,
    };

  } catch (error) {
    console.error("AI EVALUATION ERROR:", error.message);

    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      "Failed to evaluate interview"
    );
  }
};

export {
  generateQuestionsWithAI,
  evaluateInterview,
};
