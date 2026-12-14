/**
 * The ✕ in the top corner of the import screens before the import starts:
 * it leaves the import and returns to the chat list. Once the import runs,
 * the progress screen's Cancel takes over.
 */
import { Link } from 'react-router';
import { en } from '../../i18n/en';
import { CloseIcon } from '../../components/icons';

export function ImportCloseButton() {
  return (
    <Link
      to="/"
      aria-label={en.import.closeLabel}
      className="text-accent absolute end-2 top-[calc(env(safe-area-inset-top)+0.5rem)] flex min-h-11 min-w-11 items-center justify-center rounded-full"
    >
      <CloseIcon className="h-6 w-6" />
    </Link>
  );
}
