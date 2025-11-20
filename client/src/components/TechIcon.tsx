import {
  SiAmazon,
  SiSharp,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiAngular,
  SiVuedotjs,
  SiNodedotjs,
  SiDocker,
  SiKubernetes,
  SiGooglecloud,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiGit,
  SiGithub,
  SiGitlab,
  SiJenkins,
  SiTerraform,
  SiAnsible,
  SiGraphql,
  SiRust,
  SiGo,
  SiCplusplus,
  SiPhp,
  SiRuby,
  SiSwift,
  SiKotlin,
  SiFlutter,
  SiDjango,
  SiFlask,
  SiFastapi,
  SiExpress,
  SiNestjs,
  SiSpringboot,
  SiTailwindcss,
  SiBootstrap,
  SiSass,
  SiWebpack,
  SiVite,
  SiEslint,
  SiPrettier,
  SiJest,
  SiCypress,

  SiStorybook,
  SiFigma,
  SiAdobexd,
  SiSketch,
  SiPostman,
  SiInsomnia,
  SiElasticsearch,
  SiRabbitmq,
  SiApachekafka,
  SiNginx,
  SiApache,
  SiLinux,
  SiUbuntu,

  SiMacos,

  SiIntellijidea,
  SiPycharm,
  SiSqlite,
  SiFirebase,
  SiSupabase,
  SiVercel,
  SiNetlify,
  SiHeroku,
  SiDigitalocean,
  SiCloudflare,
  SiStripe,
  SiPaypal,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiJupyter,
  SiApachespark,
  SiTableau,

  SiGrafana,
  SiPrometheus,
  SiDatadog,
  SiSentry,
  SiSlack,
  SiDiscord,
  SiNotion,
  SiTrello,
  SiJira,
  SiConfluence,
  SiNextdotjs,
  SiNuxtdotjs,
  SiSvelte,
  SiSolid,
  SiRemix,
  SiAstro,
  SiRedux,
  SiReactquery,
  SiReactrouter,
  SiReacthookform,
  SiZod,
  SiPrisma,
  SiDrizzle,
  SiSequelize,
  SiTypeorm,
} from "react-icons/si";
import { IconType } from "react-icons";

// Mapeamento de tecnologias para ícones
const techIconMap: Record<string, IconType> = {
  // Linguagens
  javascript: SiJavascript,
  typescript: SiTypescript,
  python: SiPython,
  rust: SiRust,
  go: SiGo,
  "c++": SiCplusplus,
  "c#": SiSharp,

  php: SiPhp,
  ruby: SiRuby,
  swift: SiSwift,
  kotlin: SiKotlin,

  // Frontend Frameworks
  react: SiReact,
  angular: SiAngular,
  vue: SiVuedotjs,
  "vue.js": SiVuedotjs,
  svelte: SiSvelte,
  solid: SiSolid,
  "next.js": SiNextdotjs,
  nextjs: SiNextdotjs,
  "nuxt.js": SiNuxtdotjs,
  nuxtjs: SiNuxtdotjs,
  remix: SiRemix,
  astro: SiAstro,

  // Backend Frameworks
  "node.js": SiNodedotjs,
  nodejs: SiNodedotjs,
  django: SiDjango,
  flask: SiFlask,
  fastapi: SiFastapi,
  express: SiExpress,
  "express.js": SiExpress,
  nestjs: SiNestjs,
  "spring boot": SiSpringboot,
  springboot: SiSpringboot,

  // State Management & Libraries
  redux: SiRedux,
  "react query": SiReactquery,
  "react router": SiReactrouter,
  "react hook form": SiReacthookform,
  zod: SiZod,

  // Databases
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  postgres: SiPostgresql,
  mysql: SiMysql,
  redis: SiRedis,
  sqlite: SiSqlite,
  firebase: SiFirebase,
  supabase: SiSupabase,

  // ORMs
  prisma: SiPrisma,
  drizzle: SiDrizzle,
  sequelize: SiSequelize,
  typeorm: SiTypeorm,

  // DevOps & Cloud
  docker: SiDocker,
  kubernetes: SiKubernetes,
  aws: SiAmazon,

  gcp: SiGooglecloud,
  "google cloud": SiGooglecloud,
  terraform: SiTerraform,
  ansible: SiAnsible,
  jenkins: SiJenkins,
  nginx: SiNginx,
  apache: SiApache,

  // Version Control
  git: SiGit,
  github: SiGithub,
  gitlab: SiGitlab,

  // APIs
  graphql: SiGraphql,
  rest: SiPostman,
  "rest api": SiPostman,

  // CSS & Styling
  tailwind: SiTailwindcss,
  "tailwind css": SiTailwindcss,
  tailwindcss: SiTailwindcss,
  bootstrap: SiBootstrap,
  sass: SiSass,
  scss: SiSass,

  // Build Tools
  webpack: SiWebpack,
  vite: SiVite,

  // Testing
  jest: SiJest,
  cypress: SiCypress,

  storybook: SiStorybook,

  // Design Tools
  figma: SiFigma,
  "adobe xd": SiAdobexd,
  sketch: SiSketch,

  // API Tools
  postman: SiPostman,
  insomnia: SiInsomnia,

  // Message Queues
  elasticsearch: SiElasticsearch,
  rabbitmq: SiRabbitmq,
  kafka: SiApachekafka,

  // OS
  linux: SiLinux,
  ubuntu: SiUbuntu,

  macos: SiMacos,

  // IDEs

  intellij: SiIntellijidea,
  pycharm: SiPycharm,

  // Deployment
  vercel: SiVercel,
  netlify: SiNetlify,
  heroku: SiHeroku,
  digitalocean: SiDigitalocean,
  cloudflare: SiCloudflare,

  // Payment
  stripe: SiStripe,
  paypal: SiPaypal,

  // ML/AI
  tensorflow: SiTensorflow,
  pytorch: SiPytorch,
  "scikit-learn": SiScikitlearn,
  pandas: SiPandas,
  numpy: SiNumpy,
  jupyter: SiJupyter,
  "apache spark": SiApachespark,

  // Analytics & Monitoring
  tableau: SiTableau,

  grafana: SiGrafana,
  prometheus: SiPrometheus,
  datadog: SiDatadog,
  sentry: SiSentry,

  // Communication
  slack: SiSlack,
  discord: SiDiscord,
  notion: SiNotion,
  trello: SiTrello,
  jira: SiJira,
  confluence: SiConfluence,

  // Mobile
  flutter: SiFlutter,

  // Code Quality
  eslint: SiEslint,
  prettier: SiPrettier,
};

interface TechIconProps {
  techName: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function TechIcon({ techName, className = "w-5 h-5", style }: TechIconProps) {
  const normalizedName = techName.toLowerCase().trim();
  const Icon = techIconMap[normalizedName];

  if (!Icon) {
    // Retorna ícone genérico de código se não encontrar
    return (
      <div className={`${className} rounded bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white text-xs font-bold`}>
        {techName.substring(0, 2).toUpperCase()}
      </div>
    );
  }

  return <Icon className={className} style={style} />;
}

// Função auxiliar para obter cor baseada na tecnologia
export function getTechColor(techName: string): string {
  const normalizedName = techName.toLowerCase().trim();
  
  const colorMap: Record<string, string> = {
    javascript: "#F7DF1E",
    typescript: "#3178C6",
    python: "#3776AB",
    react: "#61DAFB",
    angular: "#DD0031",
    vue: "#4FC08D",
    "vue.js": "#4FC08D",
    "node.js": "#339933",
    nodejs: "#339933",
    docker: "#2496ED",
    kubernetes: "#326CE5",
    aws: "#FF9900",
    mongodb: "#47A248",
    postgresql: "#4169E1",
    mysql: "#4479A1",
    redis: "#DC382D",
    git: "#F05032",
    graphql: "#E10098",
    rust: "#000000",
    go: "#00ADD8",
    tailwind: "#06B6D4",
    "tailwind css": "#06B6D4",
    tailwindcss: "#06B6D4",
  };

  return colorMap[normalizedName] || "#6366f1";
}
