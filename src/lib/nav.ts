export type NavLink = { label: string; href: string; external?: boolean };
export type NavDropdown = { label: string; items: NavLink[] };
export type NavItem = NavLink | NavDropdown;

export function isDropdown(item: NavItem): item is NavDropdown {
  return "items" in item;
}

export const navbarItems: NavItem[] = [
  { label: "Resources", href: "/docs/resources/intro/" },
  {
    label: "Topics",
    items: [
      { label: "AI for Leaders", href: "/docs/ai-for-leaders/intro/" },
      { label: "Machine Learning", href: "/docs/machine-learning/intro/" },
      { label: "Deep Learning", href: "/docs/deep-learning/intro/" },
      { label: "Language Models", href: "/docs/language-models/intro/" },
      { label: "Resources", href: "/docs/resources/intro/" },
    ],
  },
  { label: "AI Fellowship", href: "/fellowship/" },
  {
    label: "Tutorials",
    items: [
      {
        label: "Interactive Logistic Regression",
        href: "/docs/tutorials/logistic-regression/",
      },
    ],
  },
  {
    label: "GitHub",
    href: "https://github.com/ai-ml-community/ai-ml-docs",
    external: true,
  },
  { label: "Contribute", href: "/contribute/" },
];

export type SidebarCategory = {
  label: string;
  items: { id: string; href: string; label: string }[];
};

export const docsSidebar: SidebarCategory[] = [
  {
    label: "AI for Leaders",
    items: [
      { id: "ai-for-leaders/intro", href: "/docs/ai-for-leaders/intro/", label: "Intro" },
      {
        id: "ai-for-leaders/curriculum-tree",
        href: "/docs/ai-for-leaders/curriculum-tree/",
        label: "Curriculum Tree",
      },
      {
        id: "ai-for-leaders/curriculum-overview",
        href: "/docs/ai-for-leaders/curriculum-overview/",
        label: "Curriculum Overview",
      },
      {
        id: "ai-for-leaders/machine-learning-fundamentals",
        href: "/docs/ai-for-leaders/machine-learning-fundamentals/",
        label: "ML Fundamentals",
      },
      {
        id: "ai-for-leaders/classification-regression-supervised-unsupervised",
        href: "/docs/ai-for-leaders/classification-regression-supervised-unsupervised/",
        label: "Classification & Regression",
      },
      {
        id: "ai-for-leaders/algorithms-high-level-overview",
        href: "/docs/ai-for-leaders/algorithms-high-level-overview/",
        label: "Algorithms Overview",
      },
      {
        id: "ai-for-leaders/classical-ml-in-market",
        href: "/docs/ai-for-leaders/classical-ml-in-market/",
        label: "Classical ML in Market",
      },
    ],
  },
  {
    label: "Machine Learning",
    items: [
      { id: "machine-learning/intro", href: "/docs/machine-learning/intro/", label: "Intro" },
      {
        id: "machine-learning/supervised-learning",
        href: "/docs/machine-learning/supervised-learning/",
        label: "Supervised Learning",
      },
      {
        id: "machine-learning/logistic_regression_tutorial",
        href: "/docs/machine-learning/logistic_regression_tutorial/",
        label: "Logistic Regression Tutorial",
      },
    ],
  },
  {
    label: "Deep Learning",
    items: [
      { id: "deep-learning/intro", href: "/docs/deep-learning/intro/", label: "Intro" },
      {
        id: "deep-learning/perceptron",
        href: "/docs/deep-learning/perceptron/",
        label: "Perceptron",
      },
      { id: "deep-learning/CNNS", href: "/docs/deep-learning/CNNS/", label: "CNNs" },
      { id: "deep-learning/RNNs", href: "/docs/deep-learning/RNNs/", label: "RNNs" },
    ],
  },
  {
    label: "Language Models",
    items: [
      { id: "language-models/intro", href: "/docs/language-models/intro/", label: "Intro" },
      {
        id: "language-models/Tokenization",
        href: "/docs/language-models/Tokenization/",
        label: "Tokenization",
      },
      {
        id: "language-models/NNTraining",
        href: "/docs/language-models/NNTraining/",
        label: "NN Training",
      },
      {
        id: "language-models/NNInference",
        href: "/docs/language-models/NNInference/",
        label: "NN Inference",
      },
      {
        id: "language-models/NNInternals",
        href: "/docs/language-models/NNInternals/",
        label: "NN Internals",
      },
      {
        id: "language-models/PostTraining",
        href: "/docs/language-models/PostTraining/",
        label: "Post Training",
      },
      {
        id: "language-models/EvolutionGpt2",
        href: "/docs/language-models/EvolutionGpt2/",
        label: "Evolution of GPT-2",
      },
      {
        id: "language-models/BaseModels",
        href: "/docs/language-models/BaseModels/",
        label: "Base Models",
      },
      {
        id: "language-models/Hallucinations",
        href: "/docs/language-models/Hallucinations/",
        label: "Hallucinations",
      },
      {
        id: "language-models/LLMIdentity",
        href: "/docs/language-models/LLMIdentity/",
        label: "LLM Identity",
      },
      {
        id: "language-models/ThinkingInTokens",
        href: "/docs/language-models/ThinkingInTokens/",
        label: "Thinking in Tokens",
      },
      {
        id: "language-models/LLMInconsistencies",
        href: "/docs/language-models/LLMInconsistencies/",
        label: "LLM Inconsistencies",
      },
      {
        id: "language-models/PostTrainingReinforcementLearning",
        href: "/docs/language-models/PostTrainingReinforcementLearning/",
        label: "Post-Training RL",
      },
      {
        id: "language-models/ThinkingRL",
        href: "/docs/language-models/ThinkingRL/",
        label: "Thinking RL",
      },
      {
        id: "language-models/ReinforcementLearning",
        href: "/docs/language-models/ReinforcementLearning/",
        label: "Reinforcement Learning",
      },
      {
        id: "language-models/LLMJudgement",
        href: "/docs/language-models/LLMJudgement/",
        label: "LLM Judgement",
      },
      {
        id: "language-models/Multimodality",
        href: "/docs/language-models/Multimodality/",
        label: "Multimodality",
      },
      {
        id: "language-models/Evaluation",
        href: "/docs/language-models/Evaluation/",
        label: "Evaluation",
      },
      {
        id: "language-models/AccessingLLMs",
        href: "/docs/language-models/AccessingLLMs/",
        label: "Accessing LLMs",
      },
      {
        id: "language-models/QueryToResponse",
        href: "/docs/language-models/QueryToResponse/",
        label: "Query to Response",
      },
      {
        id: "language-models/HandlingHallucinationRAGLoRA",
        href: "/docs/language-models/HandlingHallucinationRAGLoRA/",
        label: "RAG & LoRA",
      },
    ],
  },
  {
    label: "Interactive Tutorials",
    items: [
      {
        id: "tutorials/logistic-regression",
        href: "/docs/tutorials/logistic-regression/",
        label: "Logistic Regression",
      },
    ],
  },
  {
    label: "Resources",
    items: [
      { id: "resources/intro", href: "/docs/resources/intro/", label: "Intro" },
    ],
  },
];

export const flatDocs = docsSidebar.flatMap((category) => category.items);

export function getDocNeighbors(id: string) {
  const index = flatDocs.findIndex((item) => item.id === id);
  return {
    prev: index > 0 ? flatDocs[index - 1] : null,
    next: index >= 0 && index < flatDocs.length - 1 ? flatDocs[index + 1] : null,
  };
}

export const footerLinks = [
  {
    title: "Docs",
    items: [
      { label: "AI for Leaders", href: "/docs/ai-for-leaders/intro/" },
      { label: "Machine Learning", href: "/docs/machine-learning/intro/" },
      { label: "Deep Learning", href: "/docs/deep-learning/intro/" },
      { label: "Language Models", href: "/docs/language-models/intro/" },
    ],
  },
  {
    title: "Community",
    items: [
      {
        label: "GitHub Discussions",
        href: "https://github.com/ai-ml-community/ai-ml-docs/discussions",
        external: true,
      },
      {
        label: "Discord",
        href: "https://discord.gg/QtzYHmfw",
        external: true,
      },
      { label: "Contribute", href: "/contribute/" },
    ],
  },
];
