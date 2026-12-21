import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { calculateExperienceDuration } from '../utils/experienceCalculator';
import { HomePage } from '../pages/HomePage';

describe('calculateExperienceDuration', () => {
  it('computes 1.5+ years as of December 2026', () => {
    const result = calculateExperienceDuration(new Date(2026, 11, 19));
    expect(result.totalMonths).toBe(20);
    expect(result.displayShort).toBe('1.5+ years');
  });
});

describe('HomePage single-page sections', () => {
  it('renders 9 skill categories including Trivy, Linux Intern, and excludes Ansible/Rocky Linux', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByText('Nikhil Repale')).toBeInTheDocument();
    expect(screen.getByText('Linux Intern')).toBeInTheDocument();
    expect(screen.getAllByText('Junior CloudOps Engineer').length).toBeGreaterThan(0);
    expect(screen.getByText('Security & Code Quality')).toBeInTheDocument();
    expect(screen.getAllByText('Trivy').length).toBeGreaterThan(0);

    expect(screen.queryByText(/Ansible/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Rocky Linux/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/90%/)).not.toBeInTheDocument();
  });
});
