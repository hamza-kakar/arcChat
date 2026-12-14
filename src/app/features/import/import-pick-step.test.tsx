/**
 * Pick-step test: the labelled file input forwards the chosen file, and
 * the close button leads back to the chat list.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { ImportPickStep } from './import-pick-step';

function renderPick(onPicked = vi.fn()) {
  return render(
    <MemoryRouter initialEntries={['/import']}>
      <Routes>
        <Route path="/import" element={<ImportPickStep onPicked={onPicked} />} />
        <Route path="/" element={<p>Chat list</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ImportPickStep', () => {
  it('forwards the picked file through the hidden input', () => {
    const onPicked = vi.fn();
    renderPick(onPicked);
    expect(screen.getByText('Import a WhatsApp export')).toBeInTheDocument();
    const input = screen.getByLabelText('Choose export file (.zip or .txt)');
    const file = new File(['x'], 'WhatsApp Chat - Family.zip');
    Object.defineProperty(input, 'files', { value: [file] });
    fireEvent.change(input);
    expect(onPicked).toHaveBeenCalledWith(file);
  });

  it('closes the import and returns to the chat list', () => {
    renderPick();
    fireEvent.click(screen.getByRole('link', { name: 'Close import' }));
    expect(screen.getByText('Chat list')).toBeInTheDocument();
  });
});
