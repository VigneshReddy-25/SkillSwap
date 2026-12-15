import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — SkillSwap` : 'SkillSwap — Your Skills Have Value. Exchange Them.';
  }, [title]);
}
