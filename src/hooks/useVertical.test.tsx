import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { VerticalProvider, useProfile, useVertical } from './useVertical';
describe('Perfil de demonstração', () => {
 it('inicia como admin', () => {
  const { result } = renderHook(() => useProfile(), { wrapper: VerticalProvider });
  expect(result.current.role).toBe('admin');
 });
 it('troca para superadmin ao vivo', () => {
  const { result } = renderHook(() => useProfile(), { wrapper: VerticalProvider });
  act(() => result.current.setRole('superadmin')); expect(result.current.role).toBe('superadmin');
 });
 it('atualiza rótulos quando a vertical muda', () => {
  const { result } = renderHook(() => useVertical(), { wrapper: VerticalProvider });
  act(() => result.current.setKey('loja')); expect(result.current.t('profissionais')).toBe('Vendedores');
 });
});