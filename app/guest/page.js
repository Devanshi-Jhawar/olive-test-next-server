'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
export default function Guest() {
  const [text, setText] = useState('loading');
  useEffect(() => { fetch('/api/hello').then(r => r.json()).then(j => setText(j.hello)); }, []);
  return (<main><h1>Guest</h1><p>API says: {text}</p><Link href="/">Home</Link></main>);
}
