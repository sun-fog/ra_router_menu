import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <article className="article">
      <h1 className="article__title">404 — страница не найдена</h1>
      <p className="article__paragraph">
        Такой страницы не существует.
      </p>
      <p className="article__paragraph">
        <Link to="/" className="article__paragraph">
          На главную
        </Link>
      </p>
    </article>
  );
}
