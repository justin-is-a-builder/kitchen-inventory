<script setup lang="ts">
import {
  BarcodeFormat,
  BrowserMultiFormatReader,
  DecodeHintType,
  type Result,
} from "@zxing/library";
import { onMounted, onUnmounted, ref } from "vue";

const props = defineProps<{
  onBarcodeDetected: (barcode: string) => void;
  onClose: () => void;
}>();

const videoRef = ref<HTMLVideoElement | null>(null);
const error = ref<string | null>(null);
const scanning = ref(true);

let codeReader: BrowserMultiFormatReader | null = null;

function playBeepSound() {
  try {
    const audioContext = new (
      globalThis.window.AudioContext ||
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((globalThis.window as any).webkitAudioContext as typeof AudioContext)
    )();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(1800, audioContext.currentTime);
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.15);

    setTimeout(() => {
      gainNode.disconnect();
      oscillator.disconnect();
    }, 200);
  } catch (e) {
    console.error("Error playing beep sound:", e);
  }
}

onMounted(() => {
  if (!videoRef.value) return;

  const hints = new Map();
  hints.set(DecodeHintType.POSSIBLE_FORMATS, [
    BarcodeFormat.EAN_13,
    BarcodeFormat.EAN_8,
    BarcodeFormat.UPC_A,
    BarcodeFormat.UPC_E,
  ]);

  codeReader = new BrowserMultiFormatReader(hints);

  codeReader
    .decodeFromConstraints(
      {
        video: { facingMode: "environment" },
      },
      videoRef.value,
      (result: Result | null, err: Error | undefined) => {
        if (result && scanning.value) {
          console.log("Barcode detected:", result.getText());
          scanning.value = false;
          playBeepSound();
          props.onBarcodeDetected(result.getText());
          setTimeout(() => {
            props.onClose();
          }, 1500);
        }

        if (err && err.name !== "NotFoundException") {
          console.error("Barcode detection error:", err);
        }
      },
    )
    .catch((err: Error) => {
      console.error("Error starting barcode scanner:", err);
      error.value = `Could not access camera. Please ensure you've granted camera permissions. ${err.message}`;
    });
});

onUnmounted(() => {
  codeReader?.reset();
});
</script>

<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-75 z-50 flex flex-col items-center justify-center p-4"
  >
    <div class="bg-white rounded-lg shadow-lg w-full max-w-md overflow-hidden">
      <div class="p-4 bg-blue-600 text-white flex justify-between items-center">
        <h3 class="text-lg font-semibold">Scan Barcode</h3>
        <button class="text-white hover:text-gray-200 focus:outline-none" @click="onClose">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div class="relative bg-black">
        <div v-if="error" class="p-4 text-center text-red-600 bg-red-100">
          {{ error }}
        </div>
        <template v-else>
          <video ref="videoRef" class="w-full h-64 object-cover" playsinline muted />
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div class="w-64 h-48 border-2 border-blue-500 rounded-lg" />
          </div>
          <div
            class="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-center py-2"
          >
            Position barcode within the box
          </div>
        </template>
      </div>

      <div class="p-4">
        <p class="text-sm text-gray-600 mb-4">
          Hold your device so that the barcode appears in the box above.
        </p>
        <button
          class="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
          @click="onClose"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>
