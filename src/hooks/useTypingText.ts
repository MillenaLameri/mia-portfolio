import { useEffect, useState } from "react";

type UseTypingTextOptions = {
  typingDelay?: number;
  deletingDelay?: number;
  messagePause?: number;
  nextMessageDelay?: number;
};

const defaultOptions: Required<UseTypingTextOptions> = {
  typingDelay: 55,
  deletingDelay: 30,
  messagePause: 1900,
  nextMessageDelay: 350,
};

export function useTypingText(
  messages: string[],
  options: UseTypingTextOptions = {},
) {
  const settings = {
    ...defaultOptions,
    ...options,
  };

  const [messageIndex, setMessageIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (messages.length === 0) {
      setDisplayedText("");
      return;
    }

    const currentMessage = messages[messageIndex];
    const finishedTyping = displayedText === currentMessage;
    const finishedDeleting = displayedText.length === 0;

    let delay = isDeleting
      ? settings.deletingDelay
      : settings.typingDelay;

    if (!isDeleting && finishedTyping) {
      delay = settings.messagePause;
    }

    if (isDeleting && finishedDeleting) {
      delay = settings.nextMessageDelay;
    }

    const timeoutId = window.setTimeout(() => {
      if (!isDeleting) {
        if (finishedTyping) {
          setIsDeleting(true);
          return;
        }

        setDisplayedText(
          currentMessage.slice(0, displayedText.length + 1),
        );
        return;
      }

      if (finishedDeleting) {
        setIsDeleting(false);
        setMessageIndex(
          (currentIndex) =>
            (currentIndex + 1) % messages.length,
        );
        return;
      }

      setDisplayedText(
        currentMessage.slice(0, displayedText.length - 1),
      );
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [
    displayedText,
    isDeleting,
    messageIndex,
    messages,
    settings.deletingDelay,
    settings.messagePause,
    settings.nextMessageDelay,
    settings.typingDelay,
  ]);

  return displayedText;
}
