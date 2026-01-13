import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useLiveKitRoom, RoomAudioRenderer, StartAudio, useRoomContext } from '@livekit/components-react';
import type { Room } from 'livekit-client';

type TokenResponse = {
  token: string;
  room?: string;
  identity?: string;
};

// type RpcPayload = any;

export type VoiceAgentWidgetProps = {
  /**
   * Optional hooks to connect this widget to your app navigation layer.
   * If not provided, it will fall back to window events (see below).
   */
  onSetSearchCriteria?: (criteria: any) => void;
  onShowSearchResults?: (args: { criteria: any; results: any[] }) => void;
  onOpenProperty?: (propertyId: string) => void;
  onScrollToSection?: (sectionId: string) => void;
  onSetGalleryIndex?: (index: number) => void;
  onShowBookingForm?: (propertyId: string) => void;
  onShowToast?: (message: string) => void;

  /**
   * Optional: override endpoint/url.
   */
  serverUrl?: string;
  tokenEndpoint?: string;

  /**
   * Optional: start connected.
   */
  defaultConnected?: boolean;
};

function safeJsonParse(payload: string) {
  try {
    return JSON.parse(payload);
  } catch {
    return payload;
  }
}

/**
 * Registers RPC methods on the room for agent->UI control.
 * LiveKit supports room.registerRpcMethod(method, handler) :contentReference[oaicite:2]{index=2}
 */
function useAgentRpcHandlers(room: Room | undefined, props: VoiceAgentWidgetProps) {
  useEffect(() => {
    if (!room) return;

    const dispatch = (name: string, detail: any) => {
      window.dispatchEvent(new CustomEvent(`agent:${name}`, { detail }));
    };

    const handlers = {
      setSearchCriteria: async (data: any) => {
        const parsed = safeJsonParse(data.payload);
        const criteria = parsed?.criteria ?? parsed;
        props.onSetSearchCriteria?.(criteria);
        dispatch('setSearchCriteria', criteria);
        return 'ok';
      },

      showSearchResults: async (data: any) => {
        const parsed = safeJsonParse(data.payload);
        const criteria = parsed?.criteria ?? {};
        const results = parsed?.results ?? [];
        props.onShowSearchResults?.({ criteria, results });
        dispatch('showSearchResults', { criteria, results });
        return 'ok';
      },

      openProperty: async (data: any) => {
        const parsed = safeJsonParse(data.payload);
        const propertyId = parsed?.propertyId ?? parsed?.property_id ?? parsed;
        if (typeof propertyId === 'string') {
          props.onOpenProperty?.(propertyId);
          dispatch('openProperty', propertyId);
        }
        return 'ok';
      },

      scrollToSection: async (data: any) => {
        const parsed = safeJsonParse(data.payload);
        const sectionId = parsed?.sectionId ?? parsed?.section_id ?? parsed;
        if (typeof sectionId === 'string') {
          props.onScrollToSection?.(sectionId);
          dispatch('scrollToSection', sectionId);
        }
        return 'ok';
      },

      setGalleryIndex: async (data: any) => {
        const parsed = safeJsonParse(data.payload);
        const index = Number(parsed?.index ?? parsed);
        if (!Number.isNaN(index)) {
          props.onSetGalleryIndex?.(index);
          dispatch('setGalleryIndex', index);
        }
        return 'ok';
      },

      showBookingForm: async (data: any) => {
        const parsed = safeJsonParse(data.payload);
        const propertyId = parsed?.propertyId ?? parsed?.property_id ?? parsed;
        if (typeof propertyId === 'string') {
          props.onShowBookingForm?.(propertyId);
          dispatch('showBookingForm', propertyId);
        }
        return 'ok';
      },

      showToast: async (data: any) => {
        const parsed = safeJsonParse(data.payload);
        const message = parsed?.message ?? String(parsed);
        props.onShowToast?.(message);
        dispatch('showToast', message);
        return 'ok';
      },
    } as const;

    // Register methods
    // Note: room.registerRpcMethod overwrites handler of same name if re-registered :contentReference[oaicite:3]{index=3}
    Object.entries(handlers).forEach(([method, handler]) => {
      room.registerRpcMethod(method, handler as any);
    });

    return () => {
      // LiveKit doesn't require explicit unregister; you can overwrite on next register.
      // On unmount/disconnect, room will be disposed anyway.
    };
  }, [room, props]);
}

function ConnectedRoomInner(props: VoiceAgentWidgetProps) {
  const room = useRoomContext();
  useAgentRpcHandlers(room, props);

  return (
    <>
      {/* Plays all remote audio tracks (agent voice) */}
      <RoomAudioRenderer />

      {/* Helps satisfy browser autoplay policies (prompts user to enable audio) */}
      <div className="pointer-events-none fixed bottom-24 right-4 z-[60]">
        <div className="pointer-events-auto">
          <StartAudio label="Enable audio" />
        </div>
      </div>
    </>
  );
}

export function VoiceAgentWidget({
  onSetSearchCriteria,
  onShowSearchResults,
  onOpenProperty,
  onScrollToSection,
  onSetGalleryIndex,
  onShowBookingForm,
  onShowToast,
  serverUrl: serverUrlProp,
  tokenEndpoint: tokenEndpointProp,
  defaultConnected = false,
}: VoiceAgentWidgetProps) {
  const serverUrl = serverUrlProp ?? import.meta.env.VITE_LIVEKIT_URL;
  const tokenEndpoint = tokenEndpointProp ?? import.meta.env.VITE_LIVEKIT_TOKEN_ENDPOINT ?? '/api/livekit/token';

  const [connected, setConnected] = useState<boolean>(defaultConnected);
  const [token, setToken] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const { room, htmlProps } = useLiveKitRoom({
    serverUrl,
    token,
    connect: connected && !!token,
    audio: true, // publish mic audio immediately :contentReference[oaicite:4]{index=4}
    video: false,
    onDisconnected: () => {
      // keep UI button state in sync if remote disconnect happens
      setConnected(false);
    },
    onError: (e) => {
      setErr(e?.message ?? 'LiveKit connection error');
      setConnected(false);
    },
  });

  // Fetch token when user starts
  const ensureToken = useCallback(async () => {
    if (token) return token;
    setLoading(true);
    setErr(null);
    try {
      const resp = await axios.get<TokenResponse>(tokenEndpoint, {
        params: { client: 'web' },
      });
      const t = resp.data?.token;
      if (!t) throw new Error('Token endpoint did not return token');
      setToken(t);
      return t;
    } catch (e: any) {
      setErr(e?.message ?? 'Failed to fetch token');
      throw e;
    } finally {
      setLoading(false);
    }
  }, [token, tokenEndpoint]);

  const toggle = useCallback(async () => {
    if (connected) {
      setConnected(false);
      try {
        room?.disconnect();
      } catch {
        // ignore
      }
      return;
    }
    await ensureToken();
    setConnected(true);
  }, [connected, ensureToken, room]);

  const statusLabel = useMemo(() => {
    if (loading) return '…';
    if (connected) return 'On';
    return 'Talk';
  }, [connected, loading]);

  return (
    <>
      {/* Headless room root */}
      <div {...htmlProps} className="hidden" />

      {/* When connected, render audio + RPC bridge inside LiveKit context */}
      {connected && token && (
        <div className="hidden">
          <ConnectedRoomInner
            onSetSearchCriteria={onSetSearchCriteria}
            onShowSearchResults={onShowSearchResults}
            onOpenProperty={onOpenProperty}
            onScrollToSection={onScrollToSection}
            onSetGalleryIndex={onSetGalleryIndex}
            onShowBookingForm={onShowBookingForm}
            onShowToast={onShowToast}
          />
        </div>
      )}

      {/* Floating button */}
      <div className="fixed bottom-4 right-4 z-[60]">
        <button
          type="button"
          onClick={toggle}
          className={[
            'h-14 w-14 rounded-full shadow-lg ring-1 transition active:scale-95',
            'bg-slate-900 text-white ring-black/10 hover:bg-slate-800',
            connected ? 'animate-pulse' : '',
          ].join(' ')}
          aria-label={connected ? 'Stop voice assistant' : 'Start voice assistant'}
        >
          <span className="flex h-full w-full items-center justify-center text-sm font-semibold">
            {statusLabel}
          </span>
        </button>

        {/* Error bubble */}
        {err && (
          <div className="mt-2 max-w-[240px] rounded-2xl border border-red-200 bg-white px-3 py-2 text-xs text-red-700 shadow">
            {err}
          </div>
        )}
      </div>
    </>
  );
}
