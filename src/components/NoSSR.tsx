'use client';

import { useEffect, useState } from 'react';

type Props = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

export default function NoSSR({ children, fallback = null }: Props) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
