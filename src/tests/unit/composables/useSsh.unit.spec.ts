import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { defineComponent } from 'vue';
import { useSsh } from '@/composables/useSsh';
import { askNasShell } from '@/services/nasShell';
import { sshStatus } from '@/tests/fixtures/ssh';

vi.mock('@/services/nasShell', () => ({ askNasShell: vi.fn() }));

function mounted() {
  let ssh!: ReturnType<typeof useSsh>;
  const wrapper = mount(
    defineComponent({
      setup() {
        ssh = useSsh();
        return () => null;
      },
    }),
  );
  return { ssh, wrapper };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.mocked(askNasShell).mockReset();
});
afterEach(() => vi.useRealTimers());

it('follows a change in progress until it ends, and stops once closed', async () => {
  vi.mocked(askNasShell)
    .mockResolvedValueOnce(sshStatus({ busy: true }))
    .mockResolvedValueOnce(sshStatus({ busy: true }))
    .mockResolvedValue(sshStatus({ enabled: true }));
  const { ssh, wrapper } = mounted();
  await flushPromises();
  expect(ssh.busy.value).toBe(true);

  await vi.advanceTimersByTimeAsync(3000);
  expect(ssh.busy.value).toBe(true);
  await vi.advanceTimersByTimeAsync(3000);
  expect(ssh.busy.value).toBe(false);
  expect(ssh.status.value?.enabled).toBe(true);
  await vi.advanceTimersByTimeAsync(10000);
  expect(askNasShell).toHaveBeenCalledTimes(3);
  wrapper.unmount();
});

it('asks nothing more after it is closed', async () => {
  vi.mocked(askNasShell).mockResolvedValue(sshStatus({ busy: true }));
  const { wrapper } = mounted();
  await flushPromises();
  wrapper.unmount();
  await vi.advanceTimersByTimeAsync(10000);
  expect(askNasShell).toHaveBeenCalledTimes(1);
});
