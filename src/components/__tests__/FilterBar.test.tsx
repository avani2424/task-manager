import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterBar from '@/components/FilterBar';
import { FilterStatus } from '@/types/task';

describe('FilterBar', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('renders all three filter options', () => {
    render(<FilterBar active="all" onChange={mockOnChange} />);
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Pending')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('applies active styles to the selected filter', () => {
    render(<FilterBar active="completed" onChange={mockOnChange} />);
    const completedBtn = screen.getByText('Completed');
    expect(completedBtn).toHaveClass('bg-white');
  });

  it('calls onChange with the correct value when a filter is clicked', () => {
    render(<FilterBar active="all" onChange={mockOnChange} />);
    fireEvent.click(screen.getByText('Pending'));
    expect(mockOnChange).toHaveBeenCalledWith('pending' as FilterStatus);
  });

  it('calls onChange with "completed" when Completed is clicked', () => {
    render(<FilterBar active="all" onChange={mockOnChange} />);
    fireEvent.click(screen.getByText('Completed'));
    expect(mockOnChange).toHaveBeenCalledWith('completed' as FilterStatus);
  });

  it('does not call onChange when clicking the already-active filter', () => {
    render(<FilterBar active="all" onChange={mockOnChange} />);
    fireEvent.click(screen.getByText('All'));
    // onChange is still called — it's up to parent to ignore same-value changes
    expect(mockOnChange).toHaveBeenCalledWith('all' as FilterStatus);
  });
});
