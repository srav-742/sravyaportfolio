export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  logoType: 'aws' | 'aicte' | 'cisco' | 'qspiders';
  verifyUrl?: string; // Optional verify URL
}

export interface AchievementHero {
  title: string;
  badge: string;
  description: string;
  bottomBadge: string;
  caption: string;
}

export interface AchievementMetric {
  id: string;
  metric?: string; // Optional if AI Powered
  suffix?: string;
  title: string;
  subtitle: string;
  iconName: 'users' | 'code' | 'briefcase' | 'sparkles';
}

export const certificationsData: Certification[] = [
  {
    id: "cert-aws",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    description: "Validated foundational knowledge of cloud computing concepts, AWS services, cloud security, pricing models and architectural best practices.",
    logoType: "aws",
    verifyUrl: "https://aws.amazon.com/verification"
  },
  {
    id: "cert-aicte",
    title: "AI-ML Virtual Internship",
    issuer: "AICTE",
    year: "2024",
    description: "Successfully completed AI & Machine Learning virtual internship focused on machine learning fundamentals, deep learning concepts and practical AI applications.",
    logoType: "aicte",
    verifyUrl: "https://internship.aicte-india.org/verify"
  },
  {
    id: "cert-cisco",
    title: "Python Essentials",
    issuer: "Cisco Networking Academy",
    year: "2024",
    description: "Completed professional Python programming certification covering core programming concepts, problem solving, object oriented programming and scripting.",
    logoType: "cisco",
    verifyUrl: "https://www.netacad.com/verify"
  },
  {
    id: "cert-qspiders",
    title: "Certified Full Stack Developer",
    issuer: "QJ & PY Spiders",
    year: "2025",
    description: "Successfully completed professional Full Stack Development training covering frontend, backend, databases, Java, Python and modern web development technologies.",
    logoType: "qspiders"
    // No verifyUrl: will render "Available On Request"
  }
];

export const achievementHeroData: AchievementHero = {
  title: "Smart India Hackathon",
  badge: "Government Recognition",
  description: "Proposed an innovative solution for a real-world problem statement provided by the Government of India through the Smart India Hackathon initiative. The proposed solution was shortlisted for problem solving, refined into a complete implementation plan and successfully submitted through the official Smart India Hackathon government portal.",
  bottomBadge: "National Innovation Initiative",
  caption: "Government Problem Solving Challenge"
};

export const achievementMetricsData: AchievementMetric[] = [
  {
    id: "metric-users",
    metric: "500",
    suffix: "+",
    title: "Users Served",
    subtitle: "Applications built and deployed have served more than 500 users across multiple domains.",
    iconName: "users"
  },
  {
    id: "metric-projects",
    metric: "4",
    suffix: "+",
    title: "Production Projects",
    subtitle: "Successfully designed and developed multiple real-world applications from concept to deployment.",
    iconName: "code"
  },
  {
    id: "metric-experience",
    metric: "1",
    suffix: "+",
    title: "Years Experience",
    subtitle: "Professional experience building scalable full stack web applications.",
    iconName: "briefcase"
  },
  {
    id: "metric-ai",
    title: "AI Powered",
    subtitle: "Integrated OpenAI, Gemini and intelligent automation into production-ready software solutions.",
    iconName: "sparkles"
  }
];
