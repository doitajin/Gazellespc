
'use client';

import { Button } from "@/components/ui/button";
import { Link } from "@/navigation";
import { LuArrowLeft, LuTriangleAlert } from 'react-icons/lu';
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations('NotFoundPage');

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.2,
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  const numberVariants = {
    initial: { y: 30, opacity: 0, rotateX: -90 },
    animate: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-20rem)] bg-background text-center p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-md w-full"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <LuTriangleAlert className="h-16 w-16 text-accent mx-auto" />
        </motion.div>
        
        <div className="flex justify-center items-center text-8xl md:text-9xl font-bold font-headline text-primary mb-4 overflow-hidden">
            <motion.div variants={numberVariants}>4</motion.div>
            <motion.div 
                variants={numberVariants}
                initial={{ y: 30, opacity: 0, rotateX: -90, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, rotateX: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut", delay: 0.1 } }}
            >
                0
            </motion.div>
            <motion.div variants={numberVariants} transition={{delay: 0.2}}>4</motion.div>
        </div>

        <motion.h1 
          variants={itemVariants} 
          className="text-3xl font-bold tracking-tight sm:text-4xl font-headline"
        >
          {t('title')}
        </motion.h1>

        <motion.p 
          variants={itemVariants} 
          className="mt-4 text-muted-foreground"
        >
          {t('description')}
        </motion.p>

        <motion.div variants={itemVariants} className="mt-8">
          <Button asChild>
            <Link href="/">
              <LuArrowLeft className="me-2 h-4 w-4" /> {t('goHome')}
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}

    