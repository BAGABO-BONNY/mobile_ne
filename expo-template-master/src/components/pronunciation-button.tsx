import { Icon } from "@/components/icon";
import type { AudioPronunciation } from "@/utils/pronunciation";
import { cn } from "@/utils/tailwind";
import { Pause, Play, Square, Volume2 } from "@/icons";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";

export type PlaybackState = "idle" | "loading" | "playing" | "paused";

type Player = {
  play: () => void;
  pause: () => void;
  stop: () => Promise<void>;
  release: () => Promise<void>;
  onFinish: (callback: () => void) => void;
};

let activeStopPlayback: (() => Promise<void>) | null = null;

async function createNativePlayer(audioUrl: string): Promise<Player> {
  const { createAudioPlayer, setAudioModeAsync } = await import("expo-audio");
  await setAudioModeAsync({
    playsInSilentMode: true,
    shouldPlayInBackground: false,
  });

  const player = createAudioPlayer(audioUrl);
  let finishCallback: (() => void) | null = null;

  player.addListener("playbackStatusUpdate", (status) => {
    if (status.didJustFinish) {
      finishCallback?.();
    }
  });

  return {
    play: () => player.play(),
    pause: () => player.pause(),
    stop: async () => {
      player.pause();
      await player.seekTo(0);
    },
    release: async () => {
      player.remove();
    },
    onFinish: (callback) => {
      finishCallback = callback;
    },
  };
}

function createWebPlayer(audioUrl: string): Player {
  const audio = new window.Audio(audioUrl);
  let finishCallback: (() => void) | null = null;

  audio.addEventListener("ended", () => {
    finishCallback?.();
  });

  return {
    play: () => {
      void audio.play();
    },
    pause: () => {
      audio.pause();
    },
    stop: async () => {
      audio.pause();
      audio.currentTime = 0;
    },
    release: async () => {
      audio.pause();
      audio.src = "";
    },
    onFinish: (callback) => {
      finishCallback = callback;
    },
  };
}

async function loadPlayer(audioUrl: string): Promise<Player> {
  if (Platform.OS === "web") {
    return createWebPlayer(audioUrl);
  }
  return createNativePlayer(audioUrl);
}

/** Activity 3.7 — play, pause, stop; repeats until the user presses stop. */
function useAudioPlayback(audioUrl: string) {
  const playerRef = useRef<Player | null>(null);
  const keepActiveUntilStopRef = useRef(false);
  const [state, setState] = useState<PlaybackState>("idle");

  const clearActiveRegistration = useCallback((stopFn: () => Promise<void>) => {
    if (activeStopPlayback === stopFn) {
      activeStopPlayback = null;
    }
  }, []);

  const releasePlayer = useCallback(async () => {
    if (playerRef.current) {
      await playerRef.current.release();
      playerRef.current = null;
    }
  }, []);

  const stop = useCallback(async () => {
    keepActiveUntilStopRef.current = false;

    if (!playerRef.current) {
      setState("idle");
      clearActiveRegistration(stop);
      return;
    }

    await playerRef.current.stop();
    await releasePlayer();
    setState("idle");
    clearActiveRegistration(stop);
  }, [clearActiveRegistration, releasePlayer]);

  const handlePlaybackFinished = useCallback(async () => {
    if (!keepActiveUntilStopRef.current || !playerRef.current) return;

    await playerRef.current.stop();
    if (keepActiveUntilStopRef.current && playerRef.current) {
      playerRef.current.play();
      setState("playing");
    }
  }, []);

  const pause = useCallback(() => {
    if (!playerRef.current || state !== "playing") return;
    playerRef.current.pause();
    setState("paused");
  }, [state]);

  const play = useCallback(async () => {
    try {
      if (state === "paused" && playerRef.current) {
        if (activeStopPlayback && activeStopPlayback !== stop) {
          await activeStopPlayback();
        }
        keepActiveUntilStopRef.current = true;
        activeStopPlayback = stop;
        await playerRef.current.stop();
        playerRef.current.play();
        setState("playing");
        return;
      }

      if (activeStopPlayback && activeStopPlayback !== stop) {
        await activeStopPlayback();
      }

      await releasePlayer();
      setState("loading");

      const player = await loadPlayer(audioUrl);
      playerRef.current = player;

      player.onFinish(() => {
        void handlePlaybackFinished();
      });

      keepActiveUntilStopRef.current = true;
      activeStopPlayback = stop;
      player.play();
      setState("playing");
    } catch {
      await stop();
    }
  }, [audioUrl, handlePlaybackFinished, releasePlayer, state, stop]);

  const togglePlayPause = useCallback(async () => {
    if (state === "playing") {
      pause();
      return;
    }
    await play();
  }, [pause, play, state]);

  useEffect(() => {
    keepActiveUntilStopRef.current = false;
    void stop();
  }, [audioUrl, stop]);

  useEffect(() => {
    return () => {
      keepActiveUntilStopRef.current = false;
      void stop();
    };
  }, [stop]);

  return {
    state,
    play,
    pause,
    stop,
    togglePlayPause,
    isLoading: state === "loading",
    isPlaying: state === "playing",
    isPaused: state === "paused",
    isActive: state === "playing" || state === "paused",
  };
}

type PronunciationButtonProps = {
  audioUrl: string;
  label?: string;
  compact?: boolean;
};

export function PronunciationButton({
  audioUrl,
  label,
  compact = false,
}: PronunciationButtonProps) {
  const { state, togglePlayPause, stop, isLoading, isPlaying, isPaused, isActive } =
    useAudioPlayback(audioUrl);

  const mainIcon = isPlaying ? Pause : isPaused ? Play : Volume2;

  return (
    <View className={cn("flex-row items-center gap-2", compact && "gap-1.5")}>
      <Pressable
        onPress={() => void togglePlayPause()}
        disabled={isLoading}
        accessibilityRole="button"
        accessibilityLabel={
          isPlaying
            ? "Pause pronunciation"
            : isPaused
              ? "Resume pronunciation"
              : "Play pronunciation"
        }
        className={cn(
          "rounded-full border border-border bg-card items-center justify-center active:bg-muted",
          compact ? "w-10 h-10" : "w-11 h-11",
          isLoading && "opacity-60",
          isPaused && "border-primary/40 bg-primary/5",
        )}
      >
        {isLoading ? (
          <ActivityIndicator size="small" />
        ) : (
          <Icon
            icon={mainIcon}
            className={cn("text-primary", compact ? "w-4 h-4" : "w-5 h-5")}
          />
        )}
      </Pressable>

      {isActive ? (
        <Pressable
          onPress={() => void stop()}
          accessibilityRole="button"
          accessibilityLabel="Stop pronunciation"
          className="rounded-full border border-border bg-muted items-center justify-center w-9 h-9 active:bg-accent"
        >
          <Icon icon={Square} className="w-3.5 h-3.5 text-foreground" />
        </Pressable>
      ) : null}

      {label ? (
        <Text className="text-[14px] text-muted-foreground">{label}</Text>
      ) : null}
    </View>
  );
}

/** Activity 3.5 — separate speaker for each API audio URL. */
export function PronunciationList({
  pronunciations,
}: {
  pronunciations: AudioPronunciation[];
}) {
  if (pronunciations.length === 0) {
    return null;
  }

  return (
    <View className="gap-2">
      {pronunciations.map((item, index) => (
        <View
          key={`${item.audioUrl}-${index}`}
          className="flex-row items-center justify-between gap-3 py-1"
        >
          <Text className="text-[16px] text-muted-foreground flex-1">
            {item.text ?? `Pronunciation ${index + 1}`}
          </Text>
          <PronunciationButton audioUrl={item.audioUrl} compact />
        </View>
      ))}
    </View>
  );
}
