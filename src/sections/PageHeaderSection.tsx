import { motion } from 'motion/react';
import { Container } from '@/components/Container';
import { Eyebrow, Heading, Text } from '@/components/Typography';

interface PageHeaderSectionProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeaderSection({
  eyebrow,
  title,
  description,
}: PageHeaderSectionProps) {
  return (
    <section className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0.9, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading as="h1" size="page" className="mt-4">
            {title}
          </Heading>
          <Text variant="lead" className="mt-5 max-w-2xl">
            {description}
          </Text>
        </motion.div>
      </Container>
    </section>
  );
}
