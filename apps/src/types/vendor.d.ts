import 'react-native-svg';

// phosphor-react-native 3.0.6 truyền className cho Svg, react-native-svg 15 chưa khai prop này.
declare module 'react-native-svg' {
  interface SvgProps {
    className?: string;
  }
}
