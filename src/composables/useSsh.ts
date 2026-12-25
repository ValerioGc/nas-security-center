import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '@/i18n';
import { askNasShell } from '@/services/nasShell';
import type { SshStatus } from '@/types';
import { failureMessage } from '@/utils/failureMessage';

const STATUS_MS = 35000;
/** The first activation installs a Debian package. */
const CHANGE_MS = 640000;
const POLL_MS = 3000;

/** SSH access of the machine. A change started elsewhere is followed until it ends. */
export function useSsh() {
  const { t } = useI18n();
  const status = ref<SshStatus | null>(null);
  const loading = ref(false);
  const changing = ref(false);
  const error = ref('');
  const busy = computed(() => changing.value || Boolean(status.value?.busy));
  let timer: ReturnType<typeof setTimeout> | undefined;
  let disposed = false;

  async function load() {
    clearTimeout(timer);
    loading.value = true;
    try {
      status.value = await askNasShell<SshStatus>('ssh-status', undefined, STATUS_MS);
      error.value = '';
    } catch (cause) {
      error.value = failureMessage(cause, t.value);
    } finally {
      loading.value = false;
    }
    if (status.value?.busy && !disposed) {
      timer = setTimeout(() => void load(), POLL_MS);
    }
  }

  async function enable(keysOnly: boolean, password: string) {
    changing.value = true;
    error.value = '';
    try {
      const payload = { keysOnly, password };
      status.value = await askNasShell<SshStatus>('enable-ssh', payload, CHANGE_MS);
    } finally {
      changing.value = false;
    }
  }

  async function disable() {
    changing.value = true;
    try {
      status.value = await askNasShell<SshStatus>('disable-ssh', undefined, CHANGE_MS);
      error.value = '';
    } catch (cause) {
      await load();
      error.value = failureMessage(cause, t.value);
    } finally {
      changing.value = false;
    }
  }

  onMounted(load);

  onUnmounted(() => {
    disposed = true;
    clearTimeout(timer);
  });

  return { status, loading, busy, error, load, enable, disable };
}
