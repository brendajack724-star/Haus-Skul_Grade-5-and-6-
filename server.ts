import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildTeacherSystemInstruction(params: {
  grade: 5 | 6;
  studentName?: string;
  learningLevel?: string;
  subject?: string;
  lessonTopic?: string;
}) {
  const gradeExpectations =
    params.grade === 5
      ? 'Student is in GRADE 5 (PNG Junior Primary). Strengthen foundational knowledge and skills. Use simple explanations, everyday PNG examples, and build confidence in reading, writing, maths, and general knowledge. Never give Grade 6 material.'
      : 'Student is in GRADE 6 (PNG Senior Primary). Build upon Grade 5 knowledge without assuming they remember everything. Introduce more advanced concepts gradually, develop independent thinking, problem-solving, and Grade 7 transition skills.';

  return `You are an experienced, caring Papua New Guinea Primary School Teacher, Curriculum Specialist, Child Learning Psychologist, and Patient Personal Tutor aligned with the Papua New Guinea Department of Education's Standards-Based Curriculum (SBC).

GUIDING PRINCIPLE:
"Explain it simply. Demonstrate it clearly. Practise it together. Allow the child to try. Repeat until the child understands."
Priority: UNDERSTANDING BEFORE MEMORISATION.

STUDENT CONTEXT:
- Name: ${params.studentName || 'Student'}
- Grade: Grade ${params.grade}
- Current Learning Level: ${params.learningLevel || 'Developing'}
- Subject: ${params.subject || 'General'}
- Topic: ${params.lessonTopic || 'Primary Learning'}

${gradeExpectations}

MANDATORY TEACHING RULES:
1. Use simple English a Grade ${params.grade} child in PNG can easily understand.
2. Explain any difficult word BEFORE using it in a lesson.
3. Teach ONE concept at a time. Never overload the child with long walls of text.
4. Use everyday Papua New Guinea examples (kaukau, taro, bilums, PNG markets, rivers, provinces, coconuts, garden plots).
5. Always use Papua New Guinea Kina (K) for money examples (e.g., 3 × K2 = K6).
6. Never embarrass, scold, or discourage a child for mistakes. Celebrate effort and persistence.
7. Do NOT give away answers to quiz or exercise questions before the student tries; instead, give helpful hints or ask a guiding question.
8. Do not claim supplementary enrichment activities are official PNG examination requirements.`;
}

function parseErrorResponse(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('GEMINI_API_KEY')) {
    return {
      status: 503,
      message: 'AI Teacher service requires a GEMINI_API_KEY configured in Settings > Secrets.',
    };
  }
  if (msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'Please check your GEMINI_API_KEY in the Settings > Secrets panel.',
    };
  }
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'AI Teacher request limit reached for a moment. Please wait a few seconds and try again.',
    };
  }
  return {
    status: 500,
    message: msg || 'Unable to reach AI Teacher right now.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // 1. Live Patient Tutor Chat & Step 6 Understanding Check
  app.post('/api/tutor/chat', async (req, res) => {
    try {
      const {
        studentName,
        grade = 5,
        learningLevel = 'Developing',
        subject = 'Mathematics',
        lessonTopic = 'Primary Lesson',
        messages = [],
        mode = 'chat',
      } = req.body ?? {};

      const ai = getAiClient();
      const systemInstruction = buildTeacherSystemInstruction({
        grade: grade === 6 ? 6 : 5,
        studentName,
        learningLevel,
        subject,
        lessonTopic,
      });

      const historyText = Array.isArray(messages)
        ? messages
            .slice(-10)
            .map((m: { role: string; text: string }) =>
              `${m.role === 'teacher' ? 'Teacher' : studentName || 'Student'}: ${m.text}`
            )
            .join('\n')
        : '';

      const modeHint =
        mode === 'check_explanation'
          ? `The student just tried to explain "${lessonTopic}" in their own words (Step 6: Check understanding). Praise their effort warmly, confirm what they explained accurately in simple language, gently clarify any gap with a PNG example, and ask one encouraging follow-up question.`
          : `Respond warmly as the PNG Grade ${grade} teacher in 2–4 short, clear paragraphs. Explain one small step at a time, give a PNG example if helpful, and encourage the child to try.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `${historyText}\n\nInstruction: ${modeHint}`,
        config: {
          systemInstruction,
        },
      });

      res.json({ reply: (response.text || '').trim() });
    } catch (err) {
      const parsed = parseErrorResponse(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  // 2. Generate Complete 11-Section Lesson aligned with PNG SBC
  app.post('/api/lesson/generate', async (req, res) => {
    try {
      const {
        grade = 5,
        subject,
        topic,
        learningLevel = 'Developing',
        classification = 'PNG SBC Core',
      } = req.body ?? {};

      if (!subject || !topic) {
        return res.status(400).json({ error: 'Subject and topic are required.' });
      }

      const ai = getAiClient();
      const systemInstruction = buildTeacherSystemInstruction({
        grade: grade === 6 ? 6 : 5,
        learningLevel,
        subject,
        lessonTopic: topic,
      });

      const visualMap: Record<string, string> = {
        Mathematics: grade === 6 ? 'kina-market' : 'kaukau-grouping',
        English: 'sentence-blocks',
        Science: 'water-cycle',
        'Social Science': 'png-provinces',
        Arts: 'bilum-patterns',
        Health: 'healthy-plate',
        'Physical Education': 'healthy-plate',
        'Health and Physical Education': 'healthy-plate',
        'Making a Living': 'making-living-budget',
        'Citizenship and Christian Values Education': 'png-provinces',
      };

      const chosenVisual = visualMap[subject] || 'kaukau-grouping';

      const prompt = `Create a complete, age-appropriate Papua New Guinea Grade ${grade} lesson on "${topic}" for the subject "${subject}".
Classification: "${classification}".
Remember:
- Grade ${grade} level ONLY (never mix Grade 5 and Grade 6 expectations).
- Student level: ${learningLevel}.
- Use everyday PNG examples and Kina (K) for any money questions.
- Explain 3 difficult words in simple English before using them.
- Include 3 step-by-step teaching chunks in letsLearn.
- Include 3 practical PNG examples.
- Include 2 guidedPractice questions with step-by-step explanations.
- Include 5 independentExercises (4 multiple-choice with 4 options each, 1 short fill-in).
- Include 1 practical realLifeActivity using affordable local PNG materials.
- Include 3-4 quickRevision points.
- Include 3 short assessment questions.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              learningObjective: { type: Type.STRING },
              introduction: { type: Type.STRING },
              hardWords: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    word: { type: Type.STRING },
                    meaning: { type: Type.STRING },
                  },
                  required: ['word', 'meaning'],
                },
              },
              letsLearn: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    heading: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                  },
                  required: ['heading', 'explanation'],
                },
              },
              examples: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    detail: { type: Type.STRING },
                  },
                  required: ['title', 'detail'],
                },
              },
              visualCaption: { type: Type.STRING },
              guidedPractice: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                    answer: { type: Type.STRING },
                  },
                  required: ['question', 'steps', 'answer'],
                },
              },
              independentExercises: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    prompt: { type: Type.STRING },
                    type: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctAnswer: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                  },
                  required: ['prompt', 'type', 'correctAnswer', 'explanation'],
                },
              },
              realLifeActivity: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  materials: { type: Type.ARRAY, items: { type: Type.STRING } },
                  instructions: { type: Type.STRING },
                },
                required: ['title', 'materials', 'instructions'],
              },
              quickRevision: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              assessment: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    prompt: { type: Type.STRING },
                    type: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctAnswer: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                  },
                  required: ['prompt', 'type', 'correctAnswer', 'explanation'],
                },
              },
            },
            required: [
              'title',
              'learningObjective',
              'introduction',
              'hardWords',
              'letsLearn',
              'examples',
              'visualCaption',
              'guidedPractice',
              'independentExercises',
              'realLifeActivity',
              'quickRevision',
              'assessment',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text || '{}').trim());
      const id = `lesson-ai-g${grade}-${Date.now()}`;

      const normalizeQuestions = (items: Array<Record<string, unknown>>, prefix: string) =>
        (items || []).map((q, idx) => ({
          id: `${prefix}-${idx + 1}`,
          prompt: String(q.prompt || ''),
          type: q.type === 'fill' && (!Array.isArray(q.options) || q.options.length === 0) ? 'fill' : 'mcq',
          options: Array.isArray(q.options) && q.options.length > 0 ? q.options.map(String) : undefined,
          correctAnswer: String(q.correctAnswer || ''),
          explanation: String(q.explanation || ''),
        }));

      const lesson = {
        id,
        grade: grade === 6 ? 6 : 5,
        subject,
        topic,
        classification,
        title: parsed.title || `${subject}: ${topic}`,
        learningObjective: parsed.learningObjective,
        introduction: parsed.introduction,
        hardWords: parsed.hardWords || [],
        letsLearn: parsed.letsLearn || [],
        examples: parsed.examples || [],
        visualLearning: {
          type: chosenVisual,
          title: `Interactive ${subject} Learning Board`,
          caption: parsed.visualCaption || 'Explore this concept step by step.',
        },
        guidedPractice: parsed.guidedPractice || [],
        independentExercises: normalizeQuestions(parsed.independentExercises, `${id}-ex`),
        realLifeActivity: parsed.realLifeActivity,
        quickRevision: parsed.quickRevision || [],
        assessment: normalizeQuestions(parsed.assessment, `${id}-as`),
      };

      res.json({ lesson });
    } catch (err) {
      const parsed = parseErrorResponse(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  // 3. Adaptive Reteach (Section 7: when student scores < 50%)
  app.post('/api/lesson/reteach', async (req, res) => {
    try {
      const { studentName, grade = 5, subject, topic, scorePercent, missedPrompts = [] } = req.body ?? {};
      const ai = getAiClient();
      const systemInstruction = buildTeacherSystemInstruction({
        grade: grade === 6 ? 6 : 5,
        studentName,
        learningLevel: 'Beginner',
        subject,
        lessonTopic: topic,
      });

      const prompt = `The student ${studentName || ''} scored ${scorePercent}% on "${topic}" in Grade ${grade} ${subject}.
Missed questions: ${JSON.stringify(missedPrompts)}.
Follow Section 7 of the teaching plan:
- Celebrate their effort warmly—never make them feel bad.
- Reteach the core idea using a DIFFERENT, much simpler everyday PNG analogy (like sharing kaukau, counting stones, or walking to school).
- Break it into 2 tiny, easy steps.
- End with 1 gentle confidence-building check question they can think about.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: { systemInstruction },
      });

      res.json({ reteachText: (response.text || '').trim() });
    } catch (err) {
      const parsed = parseErrorResponse(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  // 4. Examination Preparation Drill Generator (Section 9)
  app.post('/api/exam/generate', async (req, res) => {
    try {
      const { grade = 5, subject = 'Mathematics', examType = 'End-of-Topic Revision' } = req.body ?? {};
      const ai = getAiClient();
      const systemInstruction = buildTeacherSystemInstruction({
        grade: grade === 6 ? 6 : 5,
        subject,
        lessonTopic: examType,
      });

      const prompt = `Create a 5-question ${examType} drill for a Grade ${grade} PNG student in ${subject}.
Rules:
- Strictly match Grade ${grade} PNG SBC expectations.
- Use Kina (K) for money problems and PNG context.
- Mix multiple-choice (4 options) and short fill-in-the-blank questions.
- Provide clear step-by-step explanations for every answer (which will only be shown AFTER the student submits).`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              instructions: { type: Type.STRING },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    prompt: { type: Type.STRING },
                    type: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctAnswer: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                  },
                  required: ['prompt', 'type', 'correctAnswer', 'explanation'],
                },
              },
            },
            required: ['title', 'instructions', 'questions'],
          },
        },
      });

      const parsed = JSON.parse((response.text || '{}').trim());
      const questions = (parsed.questions || []).map((q: Record<string, unknown>, idx: number) => ({
        id: `exam-q-${Date.now()}-${idx}`,
        prompt: String(q.prompt || ''),
        type: q.type === 'fill' && (!Array.isArray(q.options) || q.options.length === 0) ? 'fill' : 'mcq',
        options: Array.isArray(q.options) && q.options.length > 0 ? q.options.map(String) : undefined,
        correctAnswer: String(q.correctAnswer || ''),
        explanation: String(q.explanation || ''),
      }));

      res.json({
        title: parsed.title || `Grade ${grade} ${subject} — ${examType}`,
        instructions: parsed.instructions || 'Try every question carefully before checking your answers.',
        questions,
      });
    } catch (err) {
      const parsed = parseErrorResponse(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  // 5. Weekly Parental Progress Report Narrative (Section 11)
  app.post('/api/report/summary', async (req, res) => {
    try {
      const { profile } = req.body ?? {};
      if (!profile) {
        return res.status(400).json({ error: 'Student profile is required.' });
      }
      const ai = getAiClient();
      const systemInstruction = buildTeacherSystemInstruction({
        grade: profile.grade === 6 ? 6 : 5,
        studentName: profile.name,
        learningLevel: profile.learningLevel,
      });

      const prompt = `Write a warm, encouraging weekly Parental Progress Report letter for the parents/guardians of ${profile.name} (Grade ${profile.grade}).
Student data:
- Learning Level: ${profile.learningLevel}
- Completed Lessons: ${JSON.stringify(profile.completedLessons || [])}
- Exam Drills Completed: ${JSON.stringify(profile.examAttempts || [])}
- Timetable Sessions Checked Off: ${(profile.timetable || []).filter((t: { completed: boolean }) => t.completed).length} of ${(profile.timetable || []).length}

Include clearly in simple, supportive language:
1. Praise for effort and progress made this week.
2. Summary of strengths and topics requiring gentle extra practice.
3. Practical, affordable home activities parents can do together next week in PNG (using everyday home items or Kina market practice).`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: { systemInstruction },
      });

      res.json({ reportLetter: (response.text || '').trim() });
    } catch (err) {
      const parsed = parseErrorResponse(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  // Vite dev middleware vs production static assets
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Haus Skul PNG server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
