import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import InteractiveBoard from '../src/Pages/Lessons/InteractiveBoard';
import { lessonContent } from '../src/Pages/Lessons/lessonContent';
import type { BoardExercise } from '../src/types/lesson';

function mount(exercise: BoardExercise, disabled = false) {
  const onComplete = vi.fn(), onReset = vi.fn();
  render(<InteractiveBoard exercise={exercise} disabled={disabled} onComplete={onComplete} onReset={onReset} />);
  return { user: userEvent.setup(), onComplete, onReset };
}
const square = (name: string) => screen.getByRole('button', { name: new RegExp('^' + name + ',') });

it('valida coordenadas, mostra dica e reinicia', async () => {
  const exercise = lessonContent['tabuleiro-coordenadas'].exercises[0];
  const { user, onComplete, onReset } = mount(exercise);
  await user.click(square('d4'));
  expect(screen.getByRole('status')).toHaveTextContent('Procure e4');
  expect(onComplete).not.toHaveBeenCalled();
  await user.click(screen.getByRole('button', { name: 'Ver dica' }));
  expect(screen.getByText(exercise.hint)).toBeInTheDocument();
  await user.click(square('e4'));
  expect(onComplete).toHaveBeenCalledOnce();
  expect(square('e4')).toBeDisabled();
  await user.click(screen.getByRole('button', { name: 'Reiniciar exercício' }));
  expect(onReset).toHaveBeenCalledOnce();
  expect(square('e4')).toBeEnabled();
  expect(screen.queryByText(exercise.hint)).not.toBeInTheDocument();
});

it('rejeita lances ilegais e lances legais fora da solução', async () => {
  const { user, onComplete } = mount(lessonContent.cavalo.exercises[0]);
  await user.click(square('e4'));
  expect(screen.getByRole('status')).toHaveTextContent('Selecione primeiro');
  await user.click(square('g1'));
  expect(square('f3')).toHaveAccessibleName(/destino legal/);
  await user.click(square('g4'));
  expect(screen.getByRole('status')).toHaveTextContent('não é legal');
  await user.click(square('h3'));
  expect(screen.getByRole('status')).toHaveTextContent('não resolve a etapa');
  expect(onComplete).not.toHaveBeenCalled();
  await user.click(square('f3'));
  expect(square('f3')).toHaveAccessibleName(/cavalo branco/);
  expect(onComplete).toHaveBeenCalledOnce();
});

it('executa respostas guiadas e conclui somente após a última etapa', async () => {
  const { user, onComplete } = mount(lessonContent['peao-promocao'].exercises[0]);
  await user.click(square('e2'));
  await user.click(square('e4'));
  expect(square('a6')).toHaveAccessibleName(/peão preto/);
  expect(onComplete).not.toHaveBeenCalled();
  await user.click(square('e4'));
  await user.click(square('e5'));
  expect(onComplete).toHaveBeenCalledOnce();
});

it('promove automaticamente para dama', async () => {
  const { user, onComplete } = mount(lessonContent['peao-promocao'].exercises[1]);
  await user.click(square('a7'));
  await user.click(square('a8'));
  expect(square('a8')).toHaveAccessibleName(/dama branco/);
  expect(onComplete).toHaveBeenCalledOnce();
});

it('permite resolver pelo teclado', async () => {
  const { user, onComplete } = mount(lessonContent['tabuleiro-coordenadas'].exercises[0]);
  square('e4').focus();
  await user.keyboard('{Enter}');
  expect(onComplete).toHaveBeenCalledOnce();
});

it('bloqueia tabuleiro e reinício quando desabilitado', async () => {
  const { user, onComplete, onReset } = mount(lessonContent['tabuleiro-coordenadas'].exercises[0], true);
  await user.click(square('e4'));
  expect(square('e4')).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Reiniciar exercício' })).toBeDisabled();
  expect(onComplete).not.toHaveBeenCalled();
  expect(onReset).not.toHaveBeenCalled();
});

it('distingue captura, xeque e último lance sem depender apenas da cor', async () => {
  const { user, onComplete } = mount({
    title: 'Capture o atacante', instruction: 'Capture em e2.', hint: 'Use o rei.', explanation: 'Xeque resolvido.',
    fen: '7k/8/8/8/8/8/4r3/4K3 w - - 0 1', steps: [{ move: 'e1e2' }],
  });
  expect(square('e1')).toHaveClass('in-check');
  expect(square('e1')).toHaveAccessibleName(/em xeque/);
  await user.click(square('e1'));
  expect(square('e2')).toHaveClass('capture', 'legal');
  expect(square('e2')).toHaveAccessibleName(/captura disponível/);
  await user.click(square('e2'));
  expect(onComplete).toHaveBeenCalledOnce();
  expect(square('e1')).toHaveClass('last-move');
  expect(square('e2')).toHaveAccessibleName(/último lance/);
  expect(square('e2')).not.toHaveClass('in-check');
  await user.click(screen.getByRole('button', { name: 'Reiniciar exercício' }));
  expect(square('e1')).toHaveClass('in-check');
  expect(square('e2')).not.toHaveClass('last-move');
});

it('marca a captura en passant mesmo quando o destino está vazio', async () => {
  const { user } = mount(lessonContent['peao-promocao'].exercises[2]);
  await user.click(square('e5'));
  expect(square('d6')).toHaveClass('legal', 'capture');
  expect(square('d6')).toHaveAccessibleName(/vazia.*captura disponível/);
});
