import { mount } from '@vue/test-utils';
import { beforeEach, expect, it, vi } from 'vitest';
import AccessPage from '@/components/sections/AccessPage.vue';
import CertificatesPage from '@/components/sections/CertificatesPage.vue';
import DevicesPage from '@/components/sections/DevicesPage.vue';
import SecurityLogsPage from '@/components/sections/SecurityLogsPage.vue';
import SshPage from '@/components/sections/SshPage.vue';
import { setLocale } from '@/i18n';

vi.mock('@/services/nasShell', () => {
  const pending = () => new Promise<never>(() => undefined);
  return { askNasShell: vi.fn(pending), shell: { request: vi.fn(pending) } };
});

beforeEach(() => setLocale('it'));

it.each([
  ['access', AccessPage],
  ['ssh', SshPage],
  ['devices', DevicesPage],
  ['certificates', CertificatesPage],
  ['logs', SecurityLogsPage],
])('shows the spinner while the %s section loads', async (_name, page) => {
  const wrapper = mount(page);
  await wrapper.vm.$nextTick();
  const loading = wrapper.get('.app_loading');
  expect(loading.find('.loading_spinner').exists()).toBe(true);
  expect(loading.text()).toBe('Caricamento in corso');
  wrapper.unmount();
});
