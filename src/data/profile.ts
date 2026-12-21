export interface ProfileData {
  name: string;
  title: string;
  currentDesignation: string;
  company: string;
  location: string;
  experienceDisplay: string;
  headline: string;
  intro: string;
  aboutParagraphs: string[];
  email: string;
  linkedin: string;
  github: string;
  profileImage: string;
  resume: {
    filePath: string;
    fileName: string;
  };
}

export const profileData: ProfileData = {
  name: 'Nikhil Repale',
  title: 'CloudOps & DevOps Engineer',
  currentDesignation: 'Junior CloudOps Engineer',
  company: 'Rabbit and Tortoise Technology Solutions',
  location: 'Pune, Maharashtra, India',
  experienceDisplay: '1.8+ Years of Experience',
  headline: 'Building Reliable Infrastructure and Automating Application Deployments.',
  intro:
    'CloudOps and DevOps Engineer with hands-on experience in cloud infrastructure, Kubernetes, CI/CD automation, GitOps, Linux administration, production troubleshooting, and AI application deployment across cloud and on-premises environments.',
  aboutParagraphs: [
    'I manage cloud and on-premises infrastructure across AWS, Microsoft Azure, DigitalOcean, and Linux servers, focusing on reliable application delivery and operational stability.',
    'My daily responsibilities include Linux administration, Docker containerization, Kubernetes and Azure AKS workload management, Jenkins CI/CD pipelines, Trivy container image scanning, GitOps workflows, and environment management across Dev, UAT, and Production.',
    'I collaborate closely with developers to troubleshoot production issues—such as container memory limits, database connectivity, and ingress/TLS routing—while supporting AI application deployment and using AI-assisted DevOps workflows for log analysis and script review.',
  ],
  email: 'nikhilrepale22@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nikhil-repale-0009b2233/',
  github: 'https://github.com/Nikhil-Repale',
  profileImage: 'images/profile.png',
  resume: {
    filePath: 'resume/Nikhil_Repale_DevOps_Resume.pdf',
    fileName: 'Nikhil_Repale_DevOps_Resume.pdf',
  },
};
