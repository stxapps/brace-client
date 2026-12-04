'use client';
import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';

import { SHOW_BLANK } from '../types/const';

import { useTailwind } from '.';
import TopBar from './TopBar';
import Footer from './Footer';
import Link from './CustomLink';
import { CLOSURE_DATE, IMPORT_GUIDE_URL, POST_URL } from './ClosureNotice';

const SignUpPopup = dynamic(() => import('./SignUpPopup'), { ssr: false });
const SignInPopup = dynamic(() => import('./SignInPopup'), { ssr: false });

const Pricing = () => {

  const tailwind = useTailwind();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <React.Fragment>
      <TopBar rightPane={SHOW_BLANK} />
      <div className={tailwind('mx-auto w-full max-w-6xl bg-white')}>
        <div className={tailwind('mx-auto w-full max-w-4xl bg-white px-4 pt-16 pb-4 md:px-6 lg:px-8')}>
          <h1 className={tailwind('text-center text-3xl font-extrabold text-gray-900 sm:text-4xl')}>Pricing</h1>
          <p className={tailwind('mt-5 text-center leading-7 text-gray-500')}>Every extra feature is now free for everyone</p>
          <div className={tailwind('pt-10')}>
            <p className={tailwind('leading-7 text-gray-500')}>Brace.to closes on {CLOSURE_DATE}. We no longer sell subscriptions or create new accounts. If you already use Brace.to, it keeps working until then, and every extra feature is free: tags, lock lists, change title & image, dark appearance, and pin to the top. <a className={tailwind('rounded-xs font-medium text-gray-700 underline hover:text-gray-900 focus:outline-none focus:ring')} href={POST_URL} target="_blank" rel="noreferrer">Read why we’re closing</a>.</p>
            <p className={tailwind('pt-6 leading-7 text-gray-500')}>If you have a subscription, it won&apos;t renew. You keep it until the end of the period you paid for, and every period ends before Brace.to closes.</p>
            <p className={tailwind('pt-6 leading-7 text-gray-500')}>To keep your links, export them in Settings → Data → Export All Data, and <a className={tailwind('rounded-xs font-medium text-gray-700 underline hover:text-gray-900 focus:outline-none focus:ring')} href={IMPORT_GUIDE_URL} target="_blank" rel="noreferrer">import the file into Bracemark</a>, the successor to Brace.to, an end-to-end encrypted bookmark manager made by the same team.</p>
          </div>
          <div className={tailwind('pt-12 text-right')}>
            <Link className={tailwind('group mt-2 inline-block rounded-xs focus:outline-none focus:ring')} href="/">
              <span className={tailwind('pl-0.5 text-gray-500 group-hover:text-gray-600')}>Go home</span>
              <svg className={tailwind('mb-1 ml-1 inline-block w-5 text-gray-400 group-hover:text-gray-500')} viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.7071 2.29289C10.3166 1.90237 9.68342 1.90237 9.29289 2.29289L2.29289 9.29289C1.90237 9.68342 1.90237 10.3166 2.29289 10.7071C2.68342 11.0976 3.31658 11.0976 3.70711 10.7071L4 10.4142V17C4 17.5523 4.44772 18 5 18H7C7.55228 18 8 17.5523 8 17V15C8 14.4477 8.44772 14 9 14H11C11.5523 14 12 14.4477 12 15V17C12 17.5523 12.4477 18 13 18H15C15.5523 18 16 17.5523 16 17V10.4142L16.2929 10.7071C16.6834 11.0976 17.3166 11.0976 17.7071 10.7071C18.0976 10.3166 18.0976 9.68342 17.7071 9.29289L10.7071 2.29289Z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
      <SignUpPopup />
      <SignInPopup />
    </React.Fragment>
  );
};

export default React.memo(Pricing);
