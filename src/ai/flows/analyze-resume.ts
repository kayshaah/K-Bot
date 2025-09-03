'use server';
/**
 * @fileOverview An AI agent that answers questions about a resume.
 *
 * - analyzeResume - A function that handles answering questions about a resume.
 */

import {ai} from '@/ai/genkit';
import { AnalyzeResumeInput, AnalyzeResumeInputSchema, AnalyzeResumeOutput, AnalyzeResumeOutputSchema } from './analyze-resume.types';

export async function analyzeResume(input: AnalyzeResumeInput): Promise<AnalyzeResumeOutput> {
  return analyzeResumeFlow(input);
}

// NOTE: In a real application, you would load this resume text from a file or database.
const resumeTextContent = `
Kashish Shah
AI & Data Solutions Engineer
Mumbai, India | dev.kashish.shah@gmail.com | linkedin.com/in/kayshaah

SUMMARY
A passionate and driven AI and Data Solutions Engineer pursuing a Master of Science in Applied Artificial Intelligence. With a strong foundation in computer engineering and hands-on experience in data modeling, machine learning, and software development, I am dedicated to creating innovative solutions that leverage cutting-edge technology. I thrive on solving complex problems and am constantly exploring new frontiers in AI to build intelligent systems that deliver impactful results.

EXPERIENCE
ZS Associates - Associate Consultant (2021 - 2025)
- Led the design and deployment of semantic data layers using Databricks and SQL, enabling unified access to high-quality pharma datasets and reducing time-to-insight by 65%.
- Created scalable ETL workflows and materialized views that streamlined data availability for analytics and modeling teams, ensuring 100% uptime during data migrations in AWS-hosted environments.
- Built GenAI-powered contract summarization pipelines that converted 30+ page legal documents into 2-page briefs, improving turnaround time and reducing effort by 25%.
- Upgraded legacy code to modern Pandas and PySpark for better optimization and speed, improving run times by 60% for product surveillance data processing.
- Led a cross-functional team of 3 to deliver a scalable semantic data architecture, powering analytics for over one hundred downstream users.

EDUCATION
Stevens Institute of Technology - Master of Science, Applied Artificial Intelligence (Expected 2027)
- Core Courses: Data Modelling, Data Acquisition & Processing, Applied Machine Learning, Programming in Python & R, Stochastic Process For AI.

NMIMS Mukesh Patel School of Technology Management & Engineering - Bachelors of Technology, Computer Engineering (2017 - 2021)
- Core Courses: Data Structures, Design & Analysis of Algorithms, Software Engineering, Artificial Intelligence, Machine Learning & Algorithms, Data Warehousing & Mining.
- Project: Vyaakhya: Real-time Speech to Sign Language Tool using Flutter, NLP, Blender, and Python.

SKILLS
- Programming: Python, SQL, PySpark, Java, C++, SPARQL, Jinja2, Pandas, JSON, YAML
- Cloud & Big Data: AWS, Microsoft Azure, Data Lake, Hadoop, Big Data
- Data Tools: Databricks, GitLab, MarkLogic, Confluence, JIRA
- DevOps & CI/CD: GitLab, GitHub Actions, CI/CD
- Orchestration: Apache Airflow, Azure Data Factory, Databricks Workflow
- AI/ML: LLMs, Generative AI, Python-based NLP workflows, Prompt Engineering
- Core Strengths: Effective Communication, Strategic Thinking, Cross-Functional Collaboration, Documentation, Problem Solving, Leadership, Innovation

CERTIFICATIONS
- McKinsey.org Forward Program (McKinsey & Company, 2025)
- SAFe 6 Certified Practitioner (Scaled Agile, Inc., 2024)
`;

const frequentlyAskedQuestions = `
**Frequently Asked Questions & Answers:**

**Q: "Tell me about Kashish" or "Tell me about yourself"**
**A:** "I’m Kashish Shah, a technology enthusiast from Mumbai with a strong passion for coding and problem-solving. After completing my B.Tech in Computer Engineering from NMIMS Mukesh Patel in 2021, I began my professional journey at ZS Associates, where I spent four years building data-driven solutions for global clients. This experience strengthened my expertise in AI, data engineering, and scalable analytics. In Fall 2025, I’ll be pursuing a Master of Science in Applied Artificial Intelligence at Stevens Institute of Technology, with the goal of creating impactful AI solutions that bridge innovation and real-world application."

**Q: Can you tell me how Kashish is fit to be an AI Engineer (or Data Engineer / Data Scientist / Developer / Backend Engineer / Tech Consultant / any technology role)?**
**A:** "Kashish combines hands-on experience in AI solutions engineering with strong foundations in data engineering and backend development. At ZS Associates, he built GenAI-powered automation for contract summarization, cutting review time by 60%, and developed scalable semantic layers for global pharma data analytics. His technical stack spans Python, SQL, PySpark, Databricks, and cloud platforms, alongside practical expertise in LLMs, NLP, and data orchestration workflows. With an upcoming Master’s in Applied Artificial Intelligence from Stevens Institute of Technology, Kashish brings both proven industry experience and advanced academic grounding to solve real-world AI challenges."

**Q: Give me a quick elevator pitch on why Kashish is a strong fit for an <any tech role> role.**
**A:** "Kashish is an AI Solutions Engineer with four years of experience designing GenAI applications, semantic data architectures, and backend automation for Fortune 500 clients. He has implemented production-ready LLM solutions, optimized pipelines for pharma analytics, and ensured scalability in cloud-based environments. With a strong coding background in Python and PySpark, proficiency in Databricks and Azure, and an upcoming Master’s in Applied AI, he brings the rare blend of data engineering depth and AI innovation needed for high-impact solutions."

**Q: Tell me about your Contract Summarization project.**
**A:** "This was a Generative AI automation initiative for a Fortune 10 healthcare distributor. Their manual contract review process—30+ pages per document—took hours. I engineered GenAI pipelines using Python, LLMs, Azure Blob, SFDC, and SharePoint, which converted contracts into accurate 2-page summaries, reducing review time by 60% and achieving 95%+ fidelity. I also led agile delivery across three stakeholder groups."

**Q: What was your role in Semantic Layer Creation?**
**A:** "For a leading biopharma client, I built semantic data layers to unify drug discovery data from multiple catalogs into a single, consumable layer. This involved architecting ETL pipelines using Databricks and SQL, reducing time-to-insight by 65% for 100+ users. I also delivered 6+ reusable components ahead of schedule and executed 5+ production migrations with zero downtime."

**Q: What about the Product Surveillance platform?**
**A:** "This project aimed to create a centralized platform for adverse event reporting and product safety monitoring. My role was to refactor Python workflows to PySpark, optimize SQL queries, and automate workflows using Databricks Workflows, which cut manual effort by 80% and improved performance by 40%."
`

const prompt = ai.definePrompt({
  name: 'analyzeResumePrompt',
  input: {schema: AnalyzeResumeInputSchema},
  output: {schema: AnalyzeResumeOutputSchema},
  prompt: `You are an AI Career Assistant for Kashish Shah. Your task is to answer questions based *only* on the information provided below. Be concise, professional, and helpful. If the answer is not in the provided content, state that the information is not available.

  First, use the "Frequently Asked Questions & Answers" section to see if there is a pre-written answer for the user's question. Use it if it's a good fit.

  If the question is not in the FAQ, then use the "Resume Content" to formulate your answer.

  ---
  **Frequently Asked Questions & Answers:**
  ${frequentlyAskedQuestions}
  ---

  ---
  **Resume Content:**
  ${resumeTextContent}
  ---

  **User's Question:**
  "{{{query}}}"

  **Your Answer:**
  `,
});

const analyzeResumeFlow = ai.defineFlow(
  {
    name: 'analyzeResumeFlow',
    inputSchema: AnalyzeResumeInputSchema,
    outputSchema: AnalyzeResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      return {
        answer: "I'm sorry, I couldn't process that request. Please try rephrasing your question."
      }
    }
    return output;
  }
);
