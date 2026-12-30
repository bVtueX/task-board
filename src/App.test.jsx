import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from './App.jsx';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

const add = (title) => {
  fireEvent.change(screen.getByRole('textbox'), { target: { value: title } });
  fireEvent.click(screen.getByRole('button', { name: '追加' }));
};

test('タスクを追加でき、入力欄が空になる', () => {
  render(<App />);
  add('買い物');
  expect(screen.getByRole('checkbox', { name: '買い物' })).toBeTruthy();
  expect(screen.getByRole('textbox').value).toBe('');
});

test('空白だけのタスクは追加しない', () => {
  render(<App />);
  add('   ');
  expect(screen.queryByRole('checkbox')).toBeNull();
});

test('完了と未完了を切り替えられる', () => {
  render(<App />);
  add('掃除');
  const checkbox = screen.getByRole('checkbox', { name: '掃除' });
  fireEvent.click(checkbox);
  expect(checkbox.checked).toBe(true);
  expect(checkbox.closest('li').classList.contains('done')).toBe(true);
  fireEvent.click(checkbox);
  expect(checkbox.checked).toBe(false);
  expect(checkbox.closest('li').classList.contains('done')).toBe(false);
});

test('選んだタスクだけを削除する', () => {
  render(<App />);
  add('A');
  add('B');
  fireEvent.click(screen.getByRole('button', { name: 'Aを削除' }));
  expect(screen.queryByRole('checkbox', { name: 'A' })).toBeNull();
  expect(screen.getByRole('checkbox', { name: 'B' })).toBeTruthy();
});

test('再読み込みしても、追加・完了・削除の結果が残る', () => {
  const first = render(<App />);
  add('A');
  add('B');
  fireEvent.click(screen.getByRole('checkbox', { name: 'B' }));
  fireEvent.click(screen.getByRole('button', { name: 'Aを削除' }));
  first.unmount();

  render(<App />);
  expect(screen.queryByRole('checkbox', { name: 'A' })).toBeNull();
  expect(screen.getByRole('checkbox', { name: 'B' }).checked).toBe(true);

  // 復元後に追加したタスクが、既存のタスクと混ざらない
  add('C');
  expect(screen.getByRole('checkbox', { name: 'C' }).checked).toBe(false);
  fireEvent.click(screen.getByRole('button', { name: 'Cを削除' }));
  expect(screen.getByRole('checkbox', { name: 'B' })).toBeTruthy();
});

test('保存データが壊れていても起動できる', () => {
  localStorage.setItem('task-board.tasks', '{壊れたデータ');
  render(<App />);
  expect(screen.getByText('タスクはまだありません。')).toBeTruthy();
});
