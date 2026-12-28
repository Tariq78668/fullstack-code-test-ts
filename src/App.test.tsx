import { act, fireEvent, render, screen } from '@testing-library/react';
import { StrictMode } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';

const TOTAL_PAGES = 2;
const fetchMock = vi.fn<typeof fetch>();
let scrollToEnd: () => Promise<void>;

function answerWithPage(input: RequestInfo | URL) {
  const page = Number(new URL(String(input)).searchParams.get('page'));
  const data = [1, 2].map((n) => {
    const id = (page - 1) * 2 + n;
    return { id, email: `${id}@example.com`, first_name: 'User', last_name: `Number${id}`, avatar: `${id}.jpg` };
  });
  return Promise.resolve(Response.json({ page, per_page: 2, total: 4, total_pages: TOTAL_PAGES, data }));
}

const names = () => screen.queryAllByRole('listitem').map((item) => item.textContent);
const wait = (time: number) => act(() => vi.advanceTimersByTimeAsync(time));

beforeEach(() => {
  vi.useFakeTimers();
  fetchMock.mockReset().mockImplementation(answerWithPage);
  vi.stubGlobal('fetch', fetchMock);

  // jsdom has no layout, so the tests decide when the end of the list is on the screen.
  const observers = new Set<() => void>();
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      private report: () => void;
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        this.report = () => callback([{ isIntersecting: true }]);
      }
      observe() {
        observers.add(this.report);
      }
      disconnect() {
        observers.delete(this.report);
      }
    },
  );
  scrollToEnd = () =>
    act(async () => {
      observers.forEach((report) => report());
      await vi.advanceTimersByTimeAsync(0);
    });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test('shows the loader for 3 seconds and then the users', async () => {
  render(<App />);
  await wait(2999);
  expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
  expect(names()).toEqual([]);

  await wait(1);
  expect(screen.queryByRole('status', { name: 'Loading' })).not.toBeInTheDocument();
  expect(names()).toEqual(['User Number1', 'User Number2']);
});

test('loads more at the end of the list until there are no more users', async () => {
  render(<App />);
  await wait(3000);
  expect(fetchMock).toHaveBeenCalledTimes(1);

  await scrollToEnd();
  expect(names()).toEqual(['User Number1', 'User Number2', 'User Number3', 'User Number4']);
  expect(screen.getByText('No more users')).toBeInTheDocument();

  await scrollToEnd();
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

test('shows every user once in strict mode, where effects run twice', async () => {
  render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  await wait(3000);
  expect(names()).toEqual(['User Number1', 'User Number2']);
});

test.each([
  ['the network fails', () => Promise.reject(new TypeError('Failed to fetch'))],
  ['the service refuses', () => Promise.resolve(new Response('{}', { status: 401 }))],
])('offers to try again when %s', async (_, failure) => {
  render(<App />);
  await wait(3000);
  fetchMock.mockImplementationOnce(failure);
  await scrollToEnd();
  expect(screen.getByText('The users could not be loaded.')).toBeInTheDocument();
  expect(names()).toHaveLength(2);

  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  await wait(0);
  expect(names()).toHaveLength(4);
  expect(screen.getByText('No more users')).toBeInTheDocument();
});
