/**
 * Triggers a subtle native light haptic tap inside Capacitor Android/iOS apps.
 * Gracefully no-ops in standard desktop/mobile browsers.
 */
export async function triggerLightHaptic(): Promise<void> {
  try {
    const { Capacitor } = await import("@capacitor/core");
    if (!Capacitor.isNativePlatform()) return;
    const { Haptics, ImpactStyle } = await import("@capacitor/haptics");
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // Gracefully ignored on web or unsupported devices
  }
}

export async function triggerErrorHaptic(): Promise<void> {
  try {
    const { Capacitor } = await import("@capacitor/core");
    if (!Capacitor.isNativePlatform()) return;
    const { Haptics, NotificationType } = await import("@capacitor/haptics");
    await Haptics.notification({ type: NotificationType.Error });
  } catch {
    // Gracefully ignored on web or unsupported devices
  }
}
