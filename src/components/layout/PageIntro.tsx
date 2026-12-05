import { Container } from '../ui/Primitives';

export function PageIntro({ title, description }: { title: string; description?: string }) {
  return <header className="page-intro"><Container>
    <h1>{title}</h1>
    {description && <p>{description}</p>}
  </Container></header>;
}
