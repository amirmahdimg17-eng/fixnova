/**
 * Triggers a subtle native light haptic tap inside Capacitor Android/iOS apps.
 * Completely dead-code eliminated on web builds so zero extra chunks are emitted or fetched.
 */
export async function triggerLightHaptic(): Promise<void> {
  if (process.env.NEXT_PUBLIC_IS_CAPACITOR !== "true") return;
  try {
    const { Capacitor } = await import("@capacitor/core");
    if (!Capacitor.isNativePlatform()) return;
    const { Haptics, ImpactStyle } = await import("@capacitor/haptics");
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // Gracefully ignored on unsupported devices
  }
}

export async function triggerErrorHaptic(): Promise<void> {
  if (process.env.NEXT_PUBLIC_IS_CAPACITOR !== "true") return;
  try {
    const { Capacitor } = await import("@capacitor/core");
    if (!Capacitor.isNativePlatform()) return;
    const { Haptics, NotificationType } = await import("@capacitor/haptics");
    await Haptics.notification({ type: NotificationType.Error });
  } catch {
    // Gracefully ignored on unsupported devices
  }
}
