
"use client";

import { motion, stagger, useAnimate, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Word = {
    text: string;
    className?: string;
};

export const TypewriterEffect = ({
  wordsArray,
  className,
  cursorClassName,
}: {
  wordsArray: Word[][];
  className?: string;
  cursorClassName?: string;
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % wordsArray.length);
    }, 2500); // Change word every 2.5 seconds

    return () => clearInterval(interval);
  }, [wordsArray.length]);

  const wordsToRender = wordsArray[currentWordIndex].map((word) => ({
    ...word,
    text: word.text.split(""),
  }));

  const [scope, animate] = useAnimate();
  const isInView = useInView(scope);
  
  useEffect(() => {
    if (isInView) {
      animate(
        "span",
        {
          display: "inline-block",
          opacity: 1,
          width: "fit-content",
        },
        {
          duration: 0.2,
          delay: stagger(0.05),
          ease: "easeInOut",
        }
      );
    }
  }, [isInView, animate, currentWordIndex]);

  const renderWords = () => {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                ref={scope}
                key={currentWordIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{duration: 0.5}}
                className="inline"
            >
                {wordsToRender.map((word, wordIdx) => (
                    <div key={`word-${wordIdx}`} className="inline-block">
                        {word.text.map((char, charIdx) => (
                        <motion.span
                            key={`char-${charIdx}`}
                            initial={{}}
                            className={cn(
                                `dark:text-white text-black`, // Base styles
                                word.className // Custom class from props
                            )}
                        >
                            {char}
                        </motion.span>
                        ))}
                        &nbsp;
                    </div>
                ))}
            </motion.div>
        </AnimatePresence>
    );
  };

  return (
    <div
      className={cn(
        "inline-block",
        className
      )}
    >
      {renderWords()}
      <motion.span
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className={cn(
          "inline-block rounded-sm w-[4px] h-4 md:h-6 lg:h-10 bg-accent",
          cursorClassName
        )}
      ></motion.span>
    </div>
  );
};
