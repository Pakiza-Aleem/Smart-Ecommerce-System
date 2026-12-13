import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BackLink({ to, children = 'Back' }) {
  return (
    <Link to={to} className="page-back-link">
      <ArrowLeft size={17} aria-hidden="true" />
      <span>{children}</span>
    </Link>
  );
}
