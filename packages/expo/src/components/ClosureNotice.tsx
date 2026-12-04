import React from 'react';
import { View, Linking } from 'react-native';

import { useTailwind } from '.';
import Text from './CustomText';

// Brace.to closes on 31 December 2027: no new subscriptions, and every extra
//   feature is free. One place for the date and the link, used by the notice
//   here and by the subscription screen.
export const CLOSURE_DATE = '31 December 2027';
export const IMPORT_GUIDE_URL = 'https://bracemark.com/docs/import-from-brace-to';
export const POST_URL = 'https://medium.com/@stxapps/brace-to-and-justnote-close-at-the-end-of-2027-7a09d05a6b93';

export const ClosureNotice = () => {
  const tailwind = useTailwind();

  return (
    <View style={tailwind('mb-6 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 blk:border-gray-700 blk:bg-gray-800')}>
      <Text style={tailwind('text-sm font-normal text-gray-600 blk:text-gray-300')}>Brace.to closes on {CLOSURE_DATE}. <Text onPress={() => Linking.openURL(POST_URL)} style={tailwind('text-sm font-medium text-gray-800 underline blk:text-gray-100')} accessibilityRole="link">Read why</Text> · <Text onPress={() => Linking.openURL(IMPORT_GUIDE_URL)} style={tailwind('text-sm font-medium text-gray-800 underline blk:text-gray-100')} accessibilityRole="link">Move your links to Bracemark</Text></Text>
    </View>
  );
};
