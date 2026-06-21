'use client';

import Error from 'next/error';

export default function NotFound() {
  <Error statusCode={404} />;
}
