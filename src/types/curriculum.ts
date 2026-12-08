export type GradeLevel = 5 | 6;

export type LearningLevel = 'Beginner' | 'Developing' | 'Competent' | 'Advanced';

export type CurriculumClassification = 'PNG SBC Core' | 'Supplementary Practice';

export type VisualSimulationType =
  | 'kaukau-grouping'
  | 'kina-market'
  | 'water-cycle'
  | 'sentence-blocks'
  | 'png-provinces'
  | 'bilum-patterns'
  | 'healthy-plate'
  | 'making-living-budget';

export interface WordDefinition {
  word: string;
  meaning: string;
}

export interface GuidedQuestion {
  question: string;
  steps: string[];
  answer: string;
}

export interface ExerciseQuestion {
  id: string;
  prompt: string;
  type: 'mcq' | 'fill';
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface StructuredLesson {
  id: string;
  grade: GradeLevel;
  subject: string;
  topic: string;
  classification: CurriculumClassification;
  title: string;
  learningObjective: string;
  introduction: string;
  hardWords: WordDefinition[];
  letsLearn: {
    heading: string;
    explanation: string;
  }[];
  examples: {
    title: string;
    detail: string;
  }[];
  visualLearning: {
    type: VisualSimulationType;
    title: string;
    caption: string;
    imagePath?: string;
  };
  guidedPractice: GuidedQuestion[];
  independentExercises: ExerciseQuestion[];
  realLifeActivity: {
    title: string;
    materials: string[];
    instructions: string;
  };
  quickRevision: string[];
  assessment: ExerciseQuestion[];
}

export interface SubjectUnit {
  id: string;
  subject: string;
  grade: GradeLevel;
  classification: CurriculumClassification;
  title: string;
  summary: string;
  starterLessonId?: string;
}

export interface DiagnosticQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface CompletedLessonRecord {
  lessonId: string;
  subject: string;
  topic: string;
  grade: GradeLevel;
  scorePercent: number;
  dateISO: string;
  homeworkCompleted: boolean;
  needsMorePractice: boolean;
}

export interface ExamAttemptRecord {
  id: string;
  grade: GradeLevel;
  subject: string;
  examType: string;
  scorePercent: number;
  dateISO: string;
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  subject: string;
  focus: string;
  durationMinutes: number;
  completed: boolean;
}

export interface StudentProfile {
  grade: GradeLevel;
  name: string;
  preferredSubject: string;
  learningLevel: LearningLevel;
  diagnosticCompleted: boolean;
  diagnosticScore?: number;
  completedLessons: CompletedLessonRecord[];
  examAttempts: ExamAttemptRecord[];
  timetable: TimetableSlot[];
  selfExplanations: {
    lessonId: string;
    topic: string;
    text: string;
    teacherNote: string;
  }[];
}

export interface ChatMessage {
  id: string;
  role: 'teacher' | 'student';
  text: string;
  timestamp: string;
}
