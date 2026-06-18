import Container from './Container';

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  alt?: boolean;
}

export default function Section({ id, children, className = '', alt = false }: SectionProps) {
  return (
    <section
      id={id}
      className={`site-section scroll-mt-20 ${alt ? 'site-section--alt' : ''} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
