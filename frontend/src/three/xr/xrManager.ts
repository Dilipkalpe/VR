/**
 * WebXR session manager stub for future AR/VR device support.
 * Compatible with Meta Quest, Apple Vision Pro, and mobile AR browsers.
 */
export interface XRDeviceInfo {
  supported: boolean;
  deviceName: string | null;
  modes: ('immersive-vr' | 'immersive-ar')[];
}

export async function detectXRDevices(): Promise<XRDeviceInfo> {
  if (!('xr' in navigator)) {
    return { supported: false, deviceName: null, modes: [] };
  }

  const modes: ('immersive-vr' | 'immersive-ar')[] = [];
  try {
    if (await navigator.xr!.isSessionSupported('immersive-vr')) modes.push('immersive-vr');
    if (await navigator.xr!.isSessionSupported('immersive-ar')) modes.push('immersive-ar');
  } catch {
    return { supported: false, deviceName: null, modes: [] };
  }

  return {
    supported: modes.length > 0,
    deviceName: modes.includes('immersive-vr') ? 'VR Headset' : modes.includes('immersive-ar') ? 'AR Device' : null,
    modes,
  };
}

export async function startXRSession(mode: 'immersive-vr' | 'immersive-ar' = 'immersive-vr'): Promise<XRSession | null> {
  if (!('xr' in navigator)) return null;
  try {
    return await navigator.xr!.requestSession(mode, { requiredFeatures: ['local-floor'] });
  } catch {
    console.warn('XR session could not be started');
    return null;
  }
}

export function endXRSession(session: XRSession): void {
  session.end();
}
