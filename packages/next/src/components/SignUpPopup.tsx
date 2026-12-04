import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import { useSelector, useDispatch } from '../store';
import { updatePopup } from '../actions';
import { SIGN_UP_POPUP, SIGN_IN_POPUP } from '../types/const';
import { dialogBgFMV, dialogFMV } from '../types/animConfigs';

import { useSafeAreaFrame, useSafeAreaInsets, useTailwind } from '.';
import { CLOSURE_DATE, POST_URL } from './ClosureNotice';

const SignUpPopup = () => {

  const { height: safeAreaHeight } = useSafeAreaFrame();
  const insets = useSafeAreaInsets();
  const isShown = useSelector(state => state.display.isSignUpPopupShown);
  const cancelBtn = useRef(null);
  const didClick = useRef(false);
  const dispatch = useDispatch();
  const tailwind = useTailwind();

  const onPopupCloseBtnClick = () => {
    if (didClick.current) return;
    dispatch(updatePopup(SIGN_UP_POPUP, false));
    didClick.current = true;
  };

  const onSignInBtnClick = () => {
    if (didClick.current) return;
    dispatch(updatePopup(SIGN_IN_POPUP, true, null, SIGN_UP_POPUP));
    didClick.current = true;
  };

  useEffect(() => {
    if (isShown) {
      cancelBtn.current.focus();
      didClick.current = false;
    }
  }, [isShown]);

  if (!isShown) return <AnimatePresence key="AnimatePresence_SUP" />;

  const canvasStyle = {
    paddingTop: insets.top, paddingBottom: insets.bottom,
    paddingLeft: insets.left, paddingRight: insets.right,
  };

  return (
    <AnimatePresence key="AnimatePresence_SUP">
      <div style={canvasStyle} className={tailwind('fixed inset-0 z-30 overflow-hidden')}>
        <div className={tailwind('flex items-center justify-center p-4')} style={{ minHeight: safeAreaHeight }}>
          <div className={tailwind('fixed inset-0')}>
            {/* No cancel on background of SignUpPopup */}
            <motion.button ref={cancelBtn} className={tailwind('absolute inset-0 h-full w-full cursor-default bg-black/25 focus:outline-none')} variants={dialogBgFMV} initial="hidden" animate="visible" exit="hidden" />
          </div>
          <motion.div className={tailwind('w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-xl')} variants={dialogFMV} initial="hidden" animate="visible" exit="hidden" role="dialog" aria-modal="true" aria-labelledby="modal-headline">
            {/* Sign-up closed: Brace.to closes on 31 December 2027. */}
            <div className={tailwind('relative rounded-lg bg-white px-4 pt-5 pb-4 sm:p-6')}>
              <h3 className={tailwind('text-lg font-medium leading-6 text-gray-900')} id="modal-headline">Sign-ups have closed</h3>
              <p className={tailwind('mt-3 text-base leading-relaxed text-gray-500')}>Brace.to closes on {CLOSURE_DATE}, so we no longer create new accounts. If you already have an account, you can still sign in and use Brace.to until then. <a className={tailwind('rounded-xs underline hover:text-gray-700 focus:outline-none focus:ring')} href={POST_URL} target="_blank" rel="noreferrer">Read why we’re closing</a>.</p>
              <p className={tailwind('mt-3 text-base leading-relaxed text-gray-500')}>Looking for a bookmark manager? <a className={tailwind('rounded-xs underline hover:text-gray-700 focus:outline-none focus:ring')} href="https://bracemark.com" target="_blank" rel="noreferrer">Bracemark</a> is the successor to Brace.to, made by the same team.</p>
              <div className={tailwind('mt-5 flex justify-end sm:mt-6')}>
                <button onClick={onPopupCloseBtnClick} type="button" className={tailwind('rounded-md px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 focus:outline-none focus:ring')}>Close</button>
                <button onClick={onSignInBtnClick} type="button" className={tailwind('ml-3 rounded-md bg-gray-800 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-900 focus:outline-none focus:ring focus:ring-offset-2')}>Sign in</button>
              </div>
            </div>
          </motion.div>
        </div>
      </div >
    </AnimatePresence>
  );
};

export default React.memo(SignUpPopup);
