/**
 * ModernToast Component
 *
 * A beautiful, customizable toast notification system with smooth animations,
 * gradient backgrounds, and support for custom content.
 *
 * Features:
 * - Multiple notification types (success, error, info, warning, network)
 * - Gradient backgrounds for each type
 * - Smooth slide-in/slide-out animations
 * - Auto-dismiss with configurable timeout
 * - Support for custom JSX content
 * - Manual dismiss button
 * - Haptic feedback on display
 * - Full TypeScript support
 *
 * @example
 * ```tsx
 * // Basic usage
 * ModernToast.show({
 *   type: 'success',
 *   title: 'Success!',
 *   message: 'Transaction completed successfully'
 * });
 *
 * // With custom content
 * ModernToast.show({
 *   type: 'info',
 *   customContent: <CustomComponent />
 * });
 * ```
 *
 * @author SentMe Development Team
 * @version 1.0.0
 */

import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

/**
 * Toast notification types
 */
export type ToastType = "success" | "error" | "info" | "warning" | "network";

/**
 * Position of the toast on screen
 */
export type ToastPosition = "top" | "bottom";

/**
 * Configuration for toast notifications
 */
export interface ToastConfig {
  /** Type of notification - determines color scheme and icon */
  type: ToastType;

  /** Main title text */
  title?: string;

  /** Description/message text */
  message?: string;

  /** Custom JSX content (overrides title and message) */
  customContent?: React.ReactNode;

  /** Duration in milliseconds before auto-dismiss (0 = no auto-dismiss) */
  duration?: number;

  /** Position on screen */
  position?: ToastPosition;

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

/**
 * Gradient color schemes for each toast type
 */
const TOAST_GRADIENTS: Record<ToastType, string[]> = {
  success: ["#10b981", "#059669"], // Green gradient
  error: ["#ef4444", "#dc2626"], // Red gradient
  info: ["#3b82f6", "#2563eb"], // Blue gradient
  warning: ["#f59e0b", "#d97706"], // Orange gradient
  network: ["#8b5cf6", "#7c3aed"], // Purple gradient
};

/**
 * Icons for each toast type
 */
const TOAST_ICONS: Record<ToastType, string> = {
  success: "check-circle",
  error: "alert-circle",
  info: "info",
  warning: "alert-triangle",
  network: "wifi-off",
};

/**
 * Internal state management for toast
 */
class ToastManager {
  private static instance: ToastManager;
  private showCallback: ((config: ToastConfig) => void) | null = null;

  static getInstance(): ToastManager {
    if (!ToastManager.instance) {
      ToastManager.instance = new ToastManager();
    }
    return ToastManager.instance;
  }

  registerShowCallback(callback: (config: ToastConfig) => void): void {
    this.showCallback = callback;
  }

  show(config: ToastConfig): void {
    if (this.showCallback) {
      this.showCallback(config);
    } else {
      console.warn(
        "ModernToast: Toast not initialized. Add <ModernToast.Container /> to your app."
      );
    }
  }
}

/**
 * Toast Container Component
 * This should be rendered once at the root of your app
 */
export const ToastContainer: React.FC = () => {
  const [config, setConfig] = React.useState<ToastConfig | null>(null);
  const translateY = useSharedValue(-200);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Register show callback
    ToastManager.getInstance().registerShowCallback((newConfig) => {
      showToast(newConfig);
    });
  }, []);

  /**
   * Show toast notification
   */
  const showToast = (newConfig: ToastConfig) => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new config
    setConfig(newConfig);

    // Trigger haptic feedback
    if (newConfig.haptic !== false) {
      Haptics.notificationAsync(
        newConfig.type === "success"
          ? Haptics.NotificationFeedbackType.Success
          : newConfig.type === "error"
            ? Haptics.NotificationFeedbackType.Error
            : Haptics.NotificationFeedbackType.Warning
      );
    }

    // Slide in animation
    translateY.value = withSpring(-20, {
      damping: 20,
      stiffness: 90,
    });

    // Auto-dismiss
    const duration = newConfig.duration ?? 6000;
    if (duration > 0) {
      timeoutRef.current = setTimeout(() => {
        hideToast();
      }, duration);
    }
  };

  /**
   * Hide toast notification
   */
  const hideToast = () => {
    translateY.value = withTiming(-200, { duration: 300 }, (finished) => {
      if (finished) {
        runOnJS(clearToast)();
      }
    });
  };

  /**
   * Clear toast state
   */
  const clearToast = () => {
    if (config?.onDismiss) {
      config.onDismiss();
    }
    setConfig(null);
  };

  /**
   * Handle toast press
   */
  const handlePress = () => {
    if (config?.onPress) {
      config.onPress();
      hideToast();
    }
  };

  /**
   * Get icon component for toast type
   */
  const getIcon = () => {
    if (config?.customIcon) {
      return config.customIcon;
    }

    const iconName = TOAST_ICONS[config?.type || "info"];
    return <Feather name={iconName as any} size={24} color="white" />;
  };

  // Animated styles
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  if (!config) return null;

  const gradientColors = TOAST_GRADIENTS[config.type];
  const showClose = config.showCloseButton !== false;

  return (
    <Animated.View
      style={[
        styles.container,
        animatedStyle,
        config.position === "bottom" && styles.containerBottom,
      ]}
    >
      <TouchableOpacity
        activeOpacity={config.onPress ? 0.9 : 1}
        onPress={handlePress}
        disabled={!config.onPress}
      >
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {/* Custom Content */}
          {config.customContent ? (
            <View style={styles.customContentContainer}>
              {config.customContent}
            </View>
          ) : (
            /* Default Content */
            <View style={styles.content}>
              {/* Icon */}
              <View style={styles.iconContainer}>{getIcon()}</View>

              {/* Text Content */}
              <View style={styles.textContainer}>
                {config.title && (
                  <Text style={styles.title}>{config.title}</Text>
                )}
                {config.message && (
                  <Text style={styles.message}>{config.message}</Text>
                )}

                {/* Attempts Badge (for error type) */}
                {config.type === "error" &&
                  config.attemptsRemaining !== undefined && (
                    <View style={styles.attemptsContainer}>
                      <View style={styles.attemptsBadge}>
                        <MaterialCommunityIcons
                          name="alert-circle-outline"
                          size={14}
                          color="white"
                        />
                        <Text style={styles.attemptsText}>
                          {config.attemptsRemaining}{" "}
                          {config.attemptsRemaining === 1
                            ? "attempt"
                            : "attempts"}{" "}
                          remaining
                        </Text>
                      </View>
                    </View>
                  )}
              </View>

              {/* Close Button */}
              {showClose && (
                <TouchableOpacity
                  onPress={hideToast}
                  style={styles.closeButton}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Feather name="x" size={20} color="white" />
                </TouchableOpacity>
              )}
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

/**
 * Static methods for showing toasts
 */
export const ModernToast = {
  /**
   * Main component to render in your app
   */
  Container: ToastContainer,

  /**
   * Show a toast notification
   */
  show: (config: ToastConfig) => {
    ToastManager.getInstance().show(config);
  },

  /**
   * Show a success toast
   */
  success: (title: string, message?: string, duration?: number) => {
    ToastManager.getInstance().show({
      type: "success",
      title,
      message,
      duration,
    });
  },

  /**
   * Show an error toast
   */
  error: (title: string, message?: string, duration?: number) => {
    ToastManager.getInstance().show({
      type: "error",
      title,
      message,
      duration,
    });
  },

  /**
   * Show an info toast
   */
  info: (title: string, message?: string, duration?: number) => {
    ToastManager.getInstance().show({
      type: "info",
      title,
      message,
      duration,
    });
  },

  /**
   * Show a warning toast
   */
  warning: (title: string, message?: string, duration?: number) => {
    ToastManager.getInstance().show({
      type: "warning",
      title,
      message,
      duration,
    });
  },

  /**
   * Show a network error toast
   */
  network: (message?: string, duration?: number) => {
    ToastManager.getInstance().show({
      type: "network",
      title: "Connection Error",
      message: message || "Please check your internet connection",
      duration,
    });
  },
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    elevation: 9999,
  },
  containerBottom: {
    top: undefined,
    bottom: 0,
  },
  gradient: {
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    minHeight: 80,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: "white",
    fontSize: 14,
    fontFamily: "Jakarta-Bold",
    marginBottom: 2,
  },
  message: {
    color: "rgba(255, 255, 255, 0.9)",
    fontSize: 12,
    fontFamily: "Jakarta-Medium",
    lineHeight: 16,
  },
  attemptsContainer: {
    marginTop: 6,
  },
  attemptsBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  attemptsText: {
    color: "white",
    fontSize: 11,
    fontFamily: "Jakarta-SemiBold",
    marginLeft: 4,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  customContentContainer: {
    width: "100%",
  },
});

export default ModernToast;
