# ModernToast - Beautiful Toast Notifications for React Native

A modern, highly customizable toast notification system for React Native with smooth animations, gradient backgrounds, and full TypeScript support.

## ✨ Features

- 🎨 **Beautiful Gradients** - Smooth gradient backgrounds for each notification type
- 🎭 **Multiple Types** - Success, Error, Info, Warning, and Network notification types
- 📱 **Smooth Animations** - Slide-in/slide-out animations with spring physics
- ⚡ **Auto-dismiss** - Configurable timeout with manual dismiss option
- 🎯 **Custom Content** - Support for custom JSX content
- 📳 **Haptic Feedback** - Optional haptic feedback on display
- 🔒 **Type-Safe** - Full TypeScript support with comprehensive type definitions
- 🎪 **Attempts Badge** - Special badge for showing remaining attempts (great for PIN/password screens)
- 👆 **Interactive** - Support for onPress callbacks

## 📦 Installation

```bash
# Install dependencies
npm install react-native-reanimated expo-linear-gradient expo-haptics @expo/vector-icons

# Or with yarn
yarn add react-native-reanimated expo-linear-gradient expo-haptics @expo/vector-icons
```

## 🚀 Quick Start

### 1. Add to your app root

```tsx
import ModernToast from '@/components/ModernToast';

export default function App() {
  return (
    <>
      <ModernToast.Container />
      {/* Your app content */}
    </>
  );
}
```

### 2. Show notifications

```tsx
import ModernToast from '@/components/ModernToast';

// Success notification
ModernToast.success('Payment Successful', 'Your transaction has been completed');

// Error notification
ModernToast.error('Payment Failed', 'Insufficient funds in account');

// Info notification
ModernToast.info('New Feature', 'Check out our new dark mode!');

// Warning notification
ModernToast.warning('Low Balance', 'Your balance is running low');

// Network error
ModernToast.network('Please check your internet connection');
```

## 📚 API Reference

### Basic Methods

#### `ModernToast.success(title, message?, duration?)`
Show a success notification with green gradient.

```tsx
ModernToast.success('Success!', 'Data saved successfully', 4000);
```

#### `ModernToast.error(title, message?, duration?)`
Show an error notification with red gradient.

```tsx
ModernToast.error('Error!', 'Failed to save data', 5000);
```

#### `ModernToast.info(title, message?, duration?)`
Show an info notification with blue gradient.

```tsx
ModernToast.info('Info', 'App updated to version 2.0', 3000);
```

#### `ModernToast.warning(title, message?, duration?)`
Show a warning notification with orange gradient.

```tsx
ModernToast.warning('Warning', 'Storage almost full', 4000);
```

#### `ModernToast.network(message?, duration?)`
Show a network error notification with purple gradient.

```tsx
ModernToast.network('Connection lost. Please try again.');
```

### Advanced Usage

#### `ModernToast.show(config)`
Show a notification with full configuration options.

```tsx
ModernToast.show({
  type: 'error',
  title: 'Incorrect PIN',
  message: 'Please try again',
  attemptsRemaining: 3,
  duration: 6000,
  onPress: () => console.log('Toast pressed'),
  onDismiss: () => console.log('Toast dismissed'),
  showCloseButton: true,
  haptic: true
});
```

### Configuration Options

```typescript
interface ToastConfig {
  /** Type of notification - determines color scheme and icon */
  type: 'success' | 'error' | 'info' | 'warning' | 'network';
  
  /** Main title text */
  title?: string;
  
  /** Description/message text */
  message?: string;
  
  /** Custom JSX content (overrides title and message) */
  customContent?: React.ReactNode;
  
  /** Duration in milliseconds before auto-dismiss (0 = no auto-dismiss) */
  duration?: number;
  
  /** Position on screen */
  position?: 'top' | 'bottom';
  
  /** Show manual close button */
  showCloseButton?: boolean;
  
  /** Callback when toast is dismissed */
  onDismiss?: () => void;
  
  /** Callback when toast is pressed */
  onPress?: () => void;
  
  /** Enable haptic feedback */
  haptic?: boolean;
  
  /** Custom icon component */
  customIcon?: React.ReactNode;
  
  /** Number of attempts remaining (for error type) */
  attemptsRemaining?: number;
}
```

## 🎨 Customization Examples

### Custom Content

```tsx
ModernToast.show({
  type: 'info',
  customContent: (
    <View style={{ padding: 16 }}>
      <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>
        Custom Notification
      </Text>
      <TouchableOpacity onPress={() => console.log('Button pressed')}>
        <Text style={{ color: 'white', marginTop: 8 }}>
          Click here for more details
        </Text>
      </TouchableOpacity>
    </View>
  ),
  duration: 0, // Won't auto-dismiss
  showCloseButton: true
});
```

### Custom Icon

```tsx
ModernToast.show({
  type: 'success',
  title: 'Payment Completed',
  message: '₦5,000 sent successfully',
  customIcon: <CustomIcon name="money" size={24} color="white" />,
  duration: 5000
});
```

### With Attempts Badge

```tsx
ModernToast.show({
  type: 'error',
  title: 'Incorrect PIN',
  message: 'The PIN you entered is incorrect',
  attemptsRemaining: 2,
  duration: 6000
});
```

### Interactive Toast

```tsx
ModernToast.show({
  type: 'info',
  title: 'New Message',
  message: 'You have 3 unread messages',
  onPress: () => {
    // Navigate to messages screen
    router.push('/messages');
  },
  duration: 5000
});
```

### Bottom Position

```tsx
ModernToast.show({
  type: 'success',
  title: 'File Downloaded',
  message: 'Document.pdf saved to Downloads',
  position: 'bottom',
  duration: 3000
});
```

## 🎭 Toast Types & Colors

| Type | Gradient Colors | Use Case |
|------|----------------|----------|
| `success` | Green (#10b981 → #059669) | Successful operations, confirmations |
| `error` | Red (#ef4444 → #dc2626) | Errors, failures, invalid inputs |
| `info` | Blue (#3b82f6 → #2563eb) | General information, tips |
| `warning` | Orange (#f59e0b → #d97706) | Warnings, cautions |
| `network` | Purple (#8b5cf6 → #7c3aed) | Network/connectivity issues |

## 🔧 Advanced Configuration

### Disable Auto-dismiss

```tsx
ModernToast.show({
  type: 'error',
  title: 'Critical Error',
  message: 'Please contact support',
  duration: 0, // Won't auto-dismiss
  showCloseButton: true // User must manually close
});
```

### Disable Haptic Feedback

```tsx
ModernToast.show({
  type: 'info',
  title: 'Silent Notification',
  message: 'This won't vibrate',
  haptic: false
});
```

### Hide Close Button

```tsx
ModernToast.show({
  type: 'success',
  title: 'Auto-closing',
  message: 'This will auto-dismiss',
  showCloseButton: false,
  duration: 3000
});
```

## 🎯 Real-World Examples

### Payment Success

```tsx
ModernToast.success(
  'Payment Successful',
  `₦${amount.toLocaleString()} sent to ${recipientName}`,
  5000
);
```

### PIN Validation Error

```tsx
ModernToast.show({
  type: 'error',
  title: 'Incorrect PIN',
  message: 'Please try again',
  attemptsRemaining: remainingAttempts,
  duration: 6000
});
```

### Network Error

```tsx
ModernToast.network(
  'Unable to connect to server. Please check your internet connection.',
  8000
);
```

### Form Validation

```tsx
ModernToast.warning(
  'Missing Information',
  'Please fill in all required fields',
  4000
);
```

## 🏗️ Architecture

The ModernToast component uses a singleton pattern with a centralized manager:

1. **ToastManager**: Singleton that manages show callbacks
2. **ToastContainer**: UI component that renders toasts
3. **Static Methods**: Convenient methods for common toast types

This architecture ensures:
- Single toast instance across the app
- No prop drilling required
- Type-safe API
- Memory efficient

## 📝 TypeScript Support

Full TypeScript support with comprehensive type definitions:

```typescript
import ModernToast, { ToastConfig, ToastType, ToastPosition } from '@/components/ModernToast';

const config: ToastConfig = {
  type: 'success',
  title: 'Success',
  message: 'Operation completed',
  duration: 5000
};

ModernToast.show(config);
```

## 🎨 Customizing Colors

To customize gradient colors, edit the `TOAST_GRADIENTS` object in `ModernToast.tsx`:

```typescript
const TOAST_GRADIENTS: Record<ToastType, string[]> = {
  success: ["#yourColor1", "#yourColor2"],
  error: ["#yourColor1", "#yourColor2"],
  // ...
};
```

## 🐛 Troubleshooting

### Toast not showing

Make sure `<ModernToast.Container />` is rendered at the root of your app:

```tsx
export default function App() {
  return (
    <>
      <ModernToast.Container /> {/* Must be here! */}
      {/* Rest of app */}
    </>
  );
}
```

### Animation not smooth

Ensure react-native-reanimated is properly configured in your `babel.config.js`:

```javascript
module.exports = {
  presets: ['babel-preset-expo'],
  plugins: ['react-native-reanimated/plugin'], // Must be last
};
```

## 📄 License

MIT License - feel free to use in your projects!

## 🤝 Contributing

Contributions are welcome! This component is designed to be published to npm in the future.

## 📧 Support

For issues or questions, please open an issue on the repository.

---

Made with ❤️ by Mohammed Kaka
