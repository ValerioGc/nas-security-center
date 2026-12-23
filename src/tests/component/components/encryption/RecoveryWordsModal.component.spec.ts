import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, expect, it } from 'vitest';
import RecoveryWordsModal from '@/components/encryption/RecoveryWordsModal.vue';
import { setLocale } from '@/i18n';
import { WORDS } from '@/tests/fixtures/encryption';

const byTestId = (id: string) => document.querySelector<HTMLElement>(`[data-testid="${id}"]`);
const buttons = () => [...document.querySelectorAll<HTMLButtonElement>('.modal_footer button')];

function modal() {
  return mount(RecoveryWordsModal, {
    attachTo: document.body,
    props: {
      modelValue: true,
      activation: { words: WORDS, recovery: 'AB12CD34' },
      busy: false,
      verified: false,
      error: '',
    },
  });
}

beforeEach(() => setLocale('it'));

afterEach(() => {
  document.body.innerHTML = '';
});

it('goes back to the words from the verification and from the warning', async () => {
  const wrapper = modal();
  byTestId('encryption_to_verify')?.click();
  await wrapper.vm.$nextTick();
  buttons()[0]?.click();
  await wrapper.vm.$nextTick();
  expect(byTestId('encryption_words')).not.toBeNull();

  byTestId('encryption_skip')?.click();
  await wrapper.vm.$nextTick();
  buttons()[0]?.click();
  await wrapper.vm.$nextTick();
  expect(byTestId('encryption_words')).not.toBeNull();
  expect(document.body.textContent).toContain('AB12CD34');
  wrapper.unmount();
});

it('sends the typed words also on enter, and asks for the file of the recovery key', async () => {
  const wrapper = modal();
  buttons()[0]?.click();
  expect(wrapper.emitted('download')).toHaveLength(1);

  byTestId('encryption_to_verify')?.click();
  await wrapper.vm.$nextTick();
  const field = byTestId('encryption_verify_words') as HTMLTextAreaElement;
  field.value = WORDS.join(' ');
  field.dispatchEvent(new Event('input'));
  document.querySelector('form')?.dispatchEvent(new Event('submit'));
  expect(wrapper.emitted('check')).toEqual([[WORDS.join(' ')]]);
  wrapper.unmount();
});
