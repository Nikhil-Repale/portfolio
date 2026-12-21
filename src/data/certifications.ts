export interface CertificationItem {
  id: string;
  name: string;
  shortName: string;
  issuer: string;
  image?: string;
  issueDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  highlights: string[];
}

export const certificationsData: CertificationItem[] = [
  {
    id: 'aws-saa',
    name: 'AWS Certified Solutions Architect – Associate',
    shortName: 'AWS SAA',
    issuer: 'Amazon Web Services (AWS)',
    highlights: [
      'Designing resilient, scalable, and cost-aware AWS architectures.',
      'VPC networking, EC2, ECS Fargate, RDS, S3, and IAM security fundamentals.',
    ],
  },
  {
    id: 'rhcsa',
    name: 'Red Hat Certified System Administrator (RHCSA)',
    shortName: 'RHCSA',
    issuer: 'Red Hat',
    image: 'certifications/rhcsa-badge.jpg',
    issueDate: 'January 15, 2025',
    credentialId: '240-265-868',
    highlights: [
      'RHEL system administration, permissions, systemd services, and storage management.',
      'Firewalld, SSH, SELinux, and OS-level network troubleshooting.',
    ],
  },
];
