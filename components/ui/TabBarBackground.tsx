// This is a shim for web and Android where the tab bar is generally opaque.
// Export a valid React component so that React Navigation doesn't try to
// pass "style" to a React.Fragment (which causes a warning).
export default function TabBarBackground() {
  return null;
}

export function useBottomTabOverflow() {
  return 0;
}
