import { useState } from 'react';

export const useClipboard = (): [boolean, (text: string) => void] => {
  const [isCopied, setIsCopied] = useState(false);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text).then(
      () => setIsCopied(true),
      () => setIsCopied(false)
    );
    setTimeout(() => setIsCopied(false), 2000);
  };

  return [isCopied, copy];
};