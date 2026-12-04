import React from 'react';

import { useTailwind } from '.';

// Brace.to closes on 31 December 2027: no new accounts, no new subscriptions,
//   and every extra feature is free. One place for the date and the link,
//   used by the notice here and by the landing, pricing, sign-up and
//   subscription screens.
export const CLOSURE_DATE = '31 December 2027';
export const IMPORT_GUIDE_URL = 'https://bracemark.com/docs/import-from-brace-to';
export const POST_URL = 'https://medium.com/@stxapps/brace-to-and-justnote-close-at-the-end-of-2027-7a09d05a6b93';

export const ClosureNotice = () => {
  const tailwind = useTailwind();

  return (
    <div className={tailwind('mb-6 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 blk:border-gray-700 blk:bg-gray-800')}>
      <p className={tailwind('text-sm text-gray-600 blk:text-gray-300')}>Brace.to closes on {CLOSURE_DATE}. <a className={tailwind('rounded-xs font-medium text-gray-800 underline hover:text-gray-900 focus:outline-none focus:ring blk:text-gray-100 blk:hover:text-white')} href={POST_URL} target="_blank" rel="noreferrer">Read why</a> · <a className={tailwind('rounded-xs font-medium text-gray-800 underline hover:text-gray-900 focus:outline-none focus:ring blk:text-gray-100 blk:hover:text-white')} href={IMPORT_GUIDE_URL} target="_blank" rel="noreferrer">Move your links to Bracemark</a></p>
    </div>
  );
};
