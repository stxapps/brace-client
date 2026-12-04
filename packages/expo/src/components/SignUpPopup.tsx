import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View, TouchableOpacity, TouchableWithoutFeedback, BackHandler, Animated, Linking,
} from 'react-native';

import { useSelector, useDispatch } from '../store';
import { updatePopup } from '../actions';
import { SIGN_UP_POPUP, SIGN_IN_POPUP } from '../types/const';
import { dialogFMV } from '../types/animConfigs';

import { useSafeAreaInsets, useTailwind } from '.';
import Text from './CustomText';
import { CLOSURE_DATE, POST_URL } from './ClosureNotice';

const SignUpPopup = () => {

  const insets = useSafeAreaInsets();
  const isShown = useSelector(state => state.display.isSignUpPopupShown);
  const [didCloseAnimEnd, setDidCloseAnimEnd] = useState(!isShown);
  const [derivedIsShown, setDerivedIsShown] = useState(isShown);
  const popupAnim = useRef(new Animated.Value(0)).current;
  const popupBackHandler = useRef(null);
  const dispatch = useDispatch();
  const tailwind = useTailwind();

  const onPopupCloseBtnClick = useCallback(() => {
    dispatch(updatePopup(SIGN_UP_POPUP, false));
  }, [dispatch]);

  const onSignInBtnClick = useCallback(() => {
    onPopupCloseBtnClick();
    dispatch(updatePopup(SIGN_IN_POPUP, true));
  }, [onPopupCloseBtnClick, dispatch]);

  const registerPopupBackHandler = useCallback((doRegister) => {
    if (doRegister) {
      if (!popupBackHandler.current) {
        popupBackHandler.current = BackHandler.addEventListener(
          'hardwareBackPress',
          () => {
            onPopupCloseBtnClick();
            return true;
          }
        );
      }
    } else {
      if (popupBackHandler.current) {
        popupBackHandler.current.remove();
        popupBackHandler.current = null;
      }
    }
  }, [onPopupCloseBtnClick]);

  useEffect(() => {
    let didMount = true;
    if (isShown) {
      Animated.timing(popupAnim, { toValue: 1, ...dialogFMV.visible }).start();
    } else {
      Animated.timing(popupAnim, { toValue: 0, ...dialogFMV.hidden }).start(() => {
        requestAnimationFrame(() => {
          if (didMount) setDidCloseAnimEnd(true);
        });
      });
    }

    registerPopupBackHandler(isShown);
    return () => {
      didMount = false;
      registerPopupBackHandler(false);
    };
  }, [isShown, popupAnim, registerPopupBackHandler]);

  if (derivedIsShown !== isShown) {
    if (derivedIsShown && !isShown) {
      if (didCloseAnimEnd) {
        setDidCloseAnimEnd(false);
      }
    }
    setDerivedIsShown(isShown);
  }

  if (!isShown && didCloseAnimEnd) return null;

  const canvasStyle = {
    paddingTop: insets.top, paddingBottom: insets.bottom,
    paddingLeft: insets.left, paddingRight: insets.right,
  };

  const popupStyle = {
    opacity: popupAnim,
    transform: [
      { scale: popupAnim.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) },
    ],
  };
  const bgStyle = { opacity: popupAnim };

  return (
    <View style={[tailwind('absolute inset-0'), canvasStyle]}>
      {/* No cancel on background of SignUpPopup */}
      <TouchableWithoutFeedback>
        <Animated.View style={[tailwind('absolute inset-0 bg-black bg-opacity-25'), bgStyle]} />
      </TouchableWithoutFeedback>
      <View style={tailwind('flex-1 items-center justify-center p-4')}>
        <Animated.View style={[tailwind('w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-xl'), popupStyle]}>
          {/* Sign-up closed: Brace.to closes on 31 December 2027. */}
          <View style={tailwind('px-4 pt-5 pb-4 sm:p-6')}>
            <Text style={tailwind('text-lg font-medium leading-6 text-gray-900')}>Sign-ups have closed</Text>
            <Text style={tailwind('mt-3 text-base font-normal leading-6.5 text-gray-500')}>Brace.to closes on {CLOSURE_DATE}, so we no longer create new accounts. If you already have an account, you can still sign in and use Brace.to until then. <Text onPress={() => Linking.openURL(POST_URL)} style={tailwind('text-base font-normal leading-6.5 text-gray-500 underline')} accessibilityRole="link">Read why we’re closing</Text>.</Text>
            <Text style={tailwind('mt-3 text-base font-normal leading-6.5 text-gray-500')}>Looking for a bookmark manager? <Text onPress={() => Linking.openURL('https://bracemark.com')} style={tailwind('text-base font-normal leading-6.5 text-gray-500 underline')} accessibilityRole="link">Bracemark</Text> is the successor to Brace.to, made by the same team.</Text>
            <View style={tailwind('mt-5 flex-row justify-end sm:mt-6')}>
              <TouchableOpacity onPress={onPopupCloseBtnClick} style={tailwind('rounded-md px-3 py-2')}>
                <Text style={tailwind('text-sm font-medium text-gray-500')}>Close</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onSignInBtnClick} style={tailwind('ml-3 rounded-md bg-gray-800 px-4 py-2')}>
                <Text style={tailwind('text-sm font-medium text-white')}>Sign in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </View>
    </View>
  );
};

export default React.memo(SignUpPopup);
