import Groq from "groq-sdk";
import env from "../config/env.js";
import ApiError from "../utils/ApiError.js";
import HTTP_STATUS from "../constants/httpStatus.js";

const groq = new Groq({
    apiKey: env.GROQ_API_KEY,
});

const generateQuestionsWithAI = async (interview) => {
    try {
        const prompt = `
You are an expert technical interviewer.

Generate exactly ${interview.totalQuestions} interview questions.

Interview Details:

Job Role: ${interview.jobRole}
Experience Level: ${interview.experienceLevel}
Interview Type: ${interview.interviewType}
Difficulty: ${interview.difficulty}

Tech Stack:
${interview.techStack.join(", ")}

Return a JSON object in exactly this format:

{
  "questions": [
    {
      "question": "Question text here"
    }
  ]
}

Rules:
- Generate exactly ${interview.totalQuestions} questions.
- Questions must be relevant to the job role.
- Questions must match the experience level.
- Questions must match the difficulty.
- Questions must be related to the provided tech stack.
- Return ONLY valid JSON.
- Do not use markdown.
- Do not use code blocks.
- Do not add explanations.
- Every question object must contain only the "question" field.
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

        const text = completion.choices[0].message.content;

        const result = JSON.parse(text);

        if (
            !result ||
            !Array.isArray(result.questions)
        ) {
            throw new Error(
                "Invalid AI response format"
            );
        }

        if (
            result.questions.length !==
            interview.totalQuestions
        ) {
            throw new Error(
                "AI returned incorrect number of questions"
            );
        }

        return result.questions;

    } catch (error) {

        console.error("=================================");
        console.error("AI GENERATION ERROR");
        console.error("=================================");
        console.error("Message:", error.message);
        console.error("Status:", error.status);
        console.error("=================================");

        throw new ApiError(
            HTTP_STATUS.INTERNAL_SERVER_ERROR,
            "Failed to generate interview questions"
        );
    }
};

// ======================================================
// Evaluate Interview
// ======================================================

const evaluateInterview = async (interview) => {
    const prompt = `
You are an expert technical interviewer.

Evaluate the candidate's interview answers fairly and professionally.

Interview Details:

Job Role: ${interview.jobRole}
Experience Level: ${interview.experienceLevel}
Interview Type: ${interview.interviewType}
Difficulty: ${interview.difficulty}

Tech Stack:
${interview.techStack.join(", ")}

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

Return ONLY valid JSON in exactly this format:

{
  "overallScore": 85,
  "overallFeedback": "Overall feedback about the candidate's performance.",
  "questions": [
    {
      "feedback": "Detailed feedback for this answer.",
      "score": 90
    }
  ]
}

Rules:

- Return exactly ${interview.questions.length} question evaluations.
- The order of evaluations MUST match the order of the questions.
- Do not include question text.
- Every score must be a number between 0 and 100.
- Score based on technical correctness, clarity, completeness, and relevance.
- Give constructive and useful feedback.
- Return ONLY valid JSON.
- Do not use markdown.
- Do not use code blocks.
- Do not add explanations outside JSON.
`;

    try {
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

        // ==========================================
        // Validate AI Response
        // ==========================================

        if (
            !evaluation ||
            typeof evaluation !== "object"
        ) {
            throw new Error(
                "Invalid AI evaluation format"
            );
        }

        if (
            !Array.isArray(evaluation.questions)
        ) {
            throw new Error(
                "AI evaluation questions are missing"
            );
        }

        if (
            evaluation.questions.length !==
            interview.questions.length
        ) {
            throw new Error(
                "AI returned incorrect number of evaluations"
            );
        }

        // ==========================================
        // Normalize Question Evaluations
        // ==========================================

        const questions =
            evaluation.questions.map((item) => ({
                feedback:
                    typeof item.feedback === "string"
                        ? item.feedback
                        : "",

                score: Math.min(
                    100,
                    Math.max(
                        0,
                        Number(item.score) || 0
                    )
                ),
            }));

        // ==========================================
        // Return Clean Data
        // ==========================================

        return {
            overallScore: Math.min(
                100,
                Math.max(
                    0,
                    Number(evaluation.overallScore) || 0
                )
            ),

            overallFeedback:
                typeof evaluation.overallFeedback === "string"
                    ? evaluation.overallFeedback
                    : "",

            questions,
        };

    } catch (error) {
        console.error("=================================");
        console.error("AI EVALUATION ERROR");
        console.error("=================================");
        console.error("Message:", error?.message);
        console.error("Name:", error?.name);
        console.error("Status:", error?.status);
        console.error("Full Error:", error);
        console.error("=================================");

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