import { useCallback } from 'react';
import { useTheme } from '../context/theme';

const useTextToSpeech = () => {
  const { isTextToSpeechEnabled } = useTheme();

  const speakText = useCallback((text) => {

    if (isTextToSpeechEnabled) {
      console.log(text)
      const synth = window.speechSynthesis;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 0.9; // Range from 0 to 2
      utterance.rate = 1; // Range from 0.1 to 10
      utterance.volume = 0.8; // Range from 0 to 1
      synth.speak(utterance);
      console.log(synth);
    }
  }, [isTextToSpeechEnabled]);

  const voices = window.speechSynthesis.getVoices();

  const handleMouseEnter = useCallback((text) => {

    // speakText(text);
  }, []);

  const handleSelectEnter = useCallback(
    (text) => {
      speakText(text);
    },
    [speakText]
  );

  const handleMouseLeave = useCallback(() => {
    // speakText();
  }, [speakText]);

  const stopSpeech = useCallback(() => {
    const synth = window.speechSynthesis
    synth.cancel();
  }, [speakText]);

  return { handleMouseEnter, handleMouseLeave, stopSpeech, handleSelectEnter };
};

export default useTextToSpeech;
