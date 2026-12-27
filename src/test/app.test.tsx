// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import App from '../App';

// jsdom has no showModal; opening the dialog is enough for these tests.
HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
afterEach(cleanup);

test('show more reveals the remaining bullets and collapses again', async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(screen.queryByText(/Designed schemas for player data/)).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Show 4 more at Displacer Labs' }));
  expect(screen.getByText(/Designed schemas for player data/)).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Show less at Displacer Labs' }));
  expect(screen.queryByText(/Designed schemas for player data/)).toBeNull();
});

test('contact form validates, then says nothing was sent without a backend', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Get in touch' }));
  const send = () => user.click(screen.getByRole('button', { name: 'Send message'}));
  await send();
  expect(screen.getByText('Enter your name.')).toBeTruthy();
  await user.type(screen.getByLabelText('Name'), 'Sam');
  await user.type(screen.getByLabelText('Email'), 'sam@example.com');
  await user.type(screen.getByLabelText('Intro or reason for reaching out'), 'Hello');
  await send();
  expect(screen.getByText(/nothing was sent/)).toBeTruthy();
});

test('chat opens, replies with the preview message and closes', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Ask about Ryan' }));
  await user.type(screen.getByLabelText('Your question'), 'Hi{Enter}');
  expect(screen.getByText(/I’m not connected yet/)).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Close chat' }));
  expect(screen.queryByRole('dialog')).toBeNull();
});
